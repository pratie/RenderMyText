'use client';

import { useMemo, useState, useEffect } from 'react';
import { Card } from '@heroui/card';
import { Button } from '@heroui/button';
import { Textarea } from '@heroui/input';

import { generateImage, type ImageSize } from '@/lib/image-generation-client';
import { type PromptCategory } from '@/lib/prompt-presets';
import { ErrorBoundary } from '@/components/error-boundary';
import { useSession } from '@/lib/auth-client';
import { useCreditsStore } from '@/lib/credits-store';
import { GeneratedGallery } from '@/components/dashboard/GeneratedGallery';
import { FirstTimeUserModal } from '@/components/first-time-user-modal';
import { API_CONFIG, CREDITS_CONFIG } from '@/config/app-config';

type GeneratedItem = { id: string; url: string };

export function DashboardClient() {
  const { data: session } = useSession();
  const { creditInfo, fetchCredits } = useCreditsStore();
  // Removed image upload state - we only use text input now
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [items, setItems] = useState<GeneratedItem[]>([]);
  // Removed category since we're going minimalistic
  const [imageSize, setImageSize] = useState<ImageSize>(
    CREDITS_CONFIG.DEFAULT_IMAGE_SIZE
  );
  const [prompt, setPrompt] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [loadingSpinners, setLoadingSpinners] = useState<string[]>([]);
  const [isLoadingExisting, setIsLoadingExisting] = useState(true);

  const canGenerate = useMemo(() => {
    return (
      prompt.trim().length > 10 &&
      creditInfo !== null &&
      creditInfo.total > 0
    );
  }, [prompt, creditInfo]);

  // Load existing generations and credits on component mount
  useEffect(() => {
    if (session?.user.id) {
      loadExistingGenerations();
      fetchCredits();
    }
  }, [session?.user.id]);

  // Removed category-based prompt loading for minimalistic design

  const loadExistingGenerations = async () => {
    try {
      setIsLoadingExisting(true);
      const response = await fetch(API_CONFIG.ENDPOINTS.USER_GENERATIONS);

      if (response.ok) {
        const data = await response.json();
        // Convert generations to items format, filtering out empty URLs
        const existingItems: GeneratedItem[] = data.generations.flatMap(
          (gen: { id: string; imageUrls: string | string[] }) => {
            // Handle both string (JSON) and array formats
            let urls: string[] = [];
            if (typeof gen.imageUrls === 'string') {
              try {
                urls = JSON.parse(gen.imageUrls);
              } catch {
                // If JSON parse fails, treat as single URL
                urls = [gen.imageUrls];
              }
            } else if (Array.isArray(gen.imageUrls)) {
              urls = gen.imageUrls;
            }

            return urls
              .filter((url) => typeof url === 'string' && url.trim() !== '')
              .map((url: string, idx: number) => ({
                id: `${gen.id}-${idx}`,
                url: url,
              }));
          }
        );

        setItems(existingItems);
      }
    } catch (error) {
      console.error('Error loading existing generations:', error);
    } finally {
      setIsLoadingExisting(false);
    }
  };

  const handleDeleteItem = async (itemId: string) => {
    // Show confirmation dialog
    const confirmed = window.confirm(
      'Are you sure you want to delete this image? This action cannot be undone.'
    );

    if (!confirmed) return;

    try {
      // Remove from UI immediately for better UX
      setItems(prev => prev.filter(item => item.id !== itemId));

      // Delete from database
      const response = await fetch(API_CONFIG.ENDPOINTS.DELETE_GENERATION, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ itemId }),
      });

      if (!response.ok) {
        // If API call fails, restore the item in UI
        const generationId = itemId.split('-')[0];
        const existingGenerations = await fetch(API_CONFIG.ENDPOINTS.USER_GENERATIONS);
        if (existingGenerations.ok) {
          const data = await existingGenerations.json();
          // Find and restore the deleted item
          const restoredItems = data.generations.flatMap(
            (gen: { id: string; imageUrls: string | string[] }) => {
              if (gen.id !== generationId) return [];
              
              let urls: string[] = [];
              if (typeof gen.imageUrls === 'string') {
                try {
                  urls = JSON.parse(gen.imageUrls);
                } catch {
                  urls = [gen.imageUrls];
                }
              } else if (Array.isArray(gen.imageUrls)) {
                urls = gen.imageUrls;
              }

              return urls
                .filter((url) => typeof url === 'string' && url.trim() !== '')
                .map((url: string, idx: number) => ({
                  id: `${gen.id}-${idx}`,
                  url: url,
                }))
                .filter(item => item.id === itemId);
            }
          );

          if (restoredItems.length > 0) {
            setItems(prev => [...restoredItems, ...prev]);
          }
        }
        
        throw new Error('Failed to delete from server');
      }
    } catch (error) {
      console.error('Delete error:', error);
      // Show error message to user
      setError('Failed to delete image. Please try again.');
      // Clear error after 3 seconds
      setTimeout(() => setError(null), 3000);
    }
  };

  const handleGenerate = async () => {
    if (!canGenerate) return;

    // Ensure we have a prompt
    if (!prompt.trim() || prompt.trim().length < 10) {
      setError(
        'Please provide a detailed scene description (at least 10 characters).'
      );

      return;
    }

    // Double-check credits before starting
    if (creditInfo === null || creditInfo.total <= 0) {
      setError(
        'Insufficient credits. Please purchase more credits to continue generating text renders.'
      );

      return;
    }

    setIsGenerating(true);
    setError(null);

    // Create single loading spinner
    const spinnerId = `loading-${Date.now()}`;

    setLoadingSpinners([spinnerId]);

    try {
      const promptToUse = prompt.trim() || 'professional headshot';

      const result = await generateImage({
        prompt: promptToUse,
        imageSize: imageSize,
        provider: 'replicate', // Use Replicate with fixed response parsing
      });

      if (
        result?.images &&
        Array.isArray(result.images) &&
        result.images.length > 0
      ) {
        const newItem = {
          id: `${result.requestId}-0`,
          url: result.images[0].url,
        };

        setItems(prev => [newItem, ...prev]); // Add to beginning for newest first
        setLoadingSpinners([]); // Clear loading spinners

        // Record the generation in the database
        try {
          const response = await fetch(API_CONFIG.ENDPOINTS.RECORD_GENERATION, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              prompt: promptToUse,
              category: 'Text Rendering', // Fixed category for minimalistic design
              numImages: CREDITS_CONFIG.DEFAULT_NUM_IMAGES,
              imageUrls: [result.images[0].url],
              imageSize: imageSize,
              style: 'REALISTIC',
              renderingSpeed: CREDITS_CONFIG.DEFAULT_RENDERING_SPEED,
              falRequestId: result.requestId,
            }),
          });

          if (response.ok) {
            // Refresh credits from server to get accurate breakdown
            await fetchCredits();
          } else if (response.status === 402) {
            throw new Error(
              'Insufficient credits. Please purchase more credits to continue generating text renders.'
            );
          }
        } catch (dbError) {
          console.error('Error recording generation:', dbError);
          // Don't throw here as the generation was successful, just the recording failed
        }
      } else {
        throw new Error('Invalid response from FAL API');
      }
    } catch (err) {
      console.error('Generation error:', err);
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Failed to generate images. Please try again.';

      setError(errorMessage);
    } finally {
      setIsGenerating(false);
      setLoadingSpinners([]); // Clear loading spinners on error too
    }
  };

  return (
    <ErrorBoundary>
      {session?.user.id && <FirstTimeUserModal userId={session.user.id} />}
      <section className='w-full min-h-screen flex flex-col'>
        {/* Main content area with bottom padding for fixed input */}
        <div className='flex-1 px-6 py-8 pb-32'>
          <div className='container mx-auto max-w-6xl h-full'>
            {/* Generated gallery */}
            <GeneratedGallery
              isLoadingExisting={isLoadingExisting}
              items={items}
              loadingSpinners={loadingSpinners}
              onDeleteItem={handleDeleteItem}
            />
          </div>
        </div>

        {/* Bottom input section - fixed at bottom of viewport */}
        <div className='fixed bottom-0 left-0 right-0 z-50 border-t border-default-200/30 bg-background/20 backdrop-blur-2xl shadow-2xl'>
          <div className='container mx-auto max-w-4xl px-6 py-4'>
            <div className='flex flex-col gap-3'>
              {/* Generation settings - minimal */}
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                  {/* Image size selector */}
                  <div className='flex gap-2'>
                    {[
                      { value: 'portrait_16_9' as ImageSize, label: 'Portrait' },
                      { value: 'square_hd' as ImageSize, label: 'Square' },
                      { value: 'landscape_16_9' as ImageSize, label: 'Landscape' },
                    ].map(sizeOption => (
                      <Button
                        key={sizeOption.value}
                        className='min-w-[80px]'
                        color={imageSize === sizeOption.value ? 'primary' : 'default'}
                        size='sm'
                        variant={imageSize === sizeOption.value ? 'solid' : 'bordered'}
                        onPress={() => setImageSize(sizeOption.value)}
                      >
                        {sizeOption.label}
                      </Button>
                    ))}
                  </div>
                </div>
                
                {/* Credits display */}
                <div className='text-sm text-default-600'>
                  Credits: {creditInfo?.total ?? 0}
                </div>
              </div>

              {/* Text input and generate button */}
              <div className='flex gap-3'>
                <div className='flex-1'>
                  <Textarea
                    placeholder="Describe your scene with text you want to appear... e.g., Coffee shop storefront with large window sign reading 'Fresh Roasted Daily'"
                    minRows={2}
                    maxRows={4}
                    value={prompt}
                    onChange={e => setPrompt(e.target.value)}
                    className='w-full'
                  />
                </div>
                <Button
                  color='primary'
                  isDisabled={!canGenerate || isGenerating}
                  isLoading={isGenerating}
                  size='lg'
                  className='px-8'
                  onPress={handleGenerate}
                >
                  {isGenerating ? 'Rendering...' : 'Generate'}
                </Button>
              </div>

              {/* Error message */}
              {error && (
                <div className='text-danger text-sm mt-2'>{error}</div>
              )}
            </div>
          </div>
        </div>
      </section>
    </ErrorBoundary>
  );
}
