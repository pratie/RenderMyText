// Unified client that uses Replicate as primary, FAL as backup
import { generateWithFal, type FalGenerationParams, type ImageSize } from './fal-client';

export type GenerationProvider = 'replicate' | 'fal';

export type UnifiedGenerationParams = {
  prompt: string;
  imageSize?: ImageSize;
  provider?: GenerationProvider;
};

export type UnifiedGenerationResult = {
  requestId: string;
  images: { url: string }[];
  provider: GenerationProvider;
};

// Map our ImageSize to Replicate aspect ratios
function mapImageSizeToAspectRatio(imageSize: ImageSize): '1:1' | '16:9' | '9:16' {
  switch (imageSize) {
    case 'square_hd':
      return '1:1';
    case 'landscape_16_9':
      return '16:9';
    case 'portrait_16_9':
      return '9:16';
    default:
      return '16:9';
  }
}

export async function generateImage(
  params: UnifiedGenerationParams
): Promise<UnifiedGenerationResult> {
  const { prompt, imageSize = 'landscape_16_9', provider = 'replicate' } = params;

  // Use Replicate only
  if (provider === 'replicate') {
    const response = await fetch('/api/replicate/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt,
        aspectRatio: mapImageSizeToAspectRatio(imageSize),
        goFast: true,
        guidance: 4,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Replicate API failed: ${response.status} - ${errorData.error || errorData.details || 'Unknown error'}`);
    }

    const result = await response.json();
    return {
      ...result,
      provider: 'replicate',
    };
  }

  // Only support Replicate now
  throw new Error(`Unsupported provider: ${provider}`);
}

// Re-export types for compatibility
export { type ImageSize } from './fal-client';