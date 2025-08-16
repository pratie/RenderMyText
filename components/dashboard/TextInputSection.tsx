'use client';

import { useState } from 'react';
import { Card, CardBody, CardHeader } from '@heroui/card';
import { Textarea } from '@heroui/input';
import { Button } from '@heroui/button';
import { RefreshIcon } from '@/components/icons';

interface TextInputSectionProps {
  prompt: string;
  onPromptChange: (prompt: string) => void;
  error: string | null;
}

const examplePrompts = [
  "Bookstore window display. A sign displays 'New Arrivals This Week'. Below, a shelf tag with the text 'Best-Selling Novels Here'. To the side, a colorful poster advertises 'Author Meet And Greet on Saturday'.",
  "Coffee shop storefront with a large window sign reading 'Fresh Roasted Daily'. A chalkboard menu displays 'Today&apos;s Special: Lavender Latte'. A hanging banner says 'Grand Opening Sale'.",
  "Restaurant exterior with a neon sign saying 'Tony&apos;s Pizza'. A window decal shows 'Open Late' and a sidewalk A-frame board advertises 'Wood Fired Pizza - Authentic Italian'.",
  "Retail clothing store with a window display featuring a sale sign reading '50% Off Summer Collection'. A door cling says 'New Arrivals Weekly' and a banner reads 'Fashion Forward'.",
  "Tech startup office with a reception desk sign reading 'Innovation Hub'. A wall displays 'Think Different, Build Better' and a glass door shows 'Visitors Welcome'."
];

export function TextInputSection({
  prompt,
  onPromptChange,
  error,
}: TextInputSectionProps) {
  const [isGeneratingExample, setIsGeneratingExample] = useState(false);

  const generateRandomExample = () => {
    setIsGeneratingExample(true);
    // Add a small delay for better UX
    setTimeout(() => {
      const randomPrompt = examplePrompts[Math.floor(Math.random() * examplePrompts.length)];
      onPromptChange(randomPrompt);
      setIsGeneratingExample(false);
    }, 300);
  };

  return (
    <Card className='bg-content1/60 border border-default-100'>
      <CardHeader className='text-large font-semibold'>📝 Describe Your Scene</CardHeader>
      <CardBody className='flex flex-col gap-6'>
        <div className='relative'>
          <Textarea
            aria-label='Scene description'
            description='Describe the scene with text you want to appear. Be specific about signs, labels, posters, and text placement.'
            label='Scene Description'
            minRows={6}
            placeholder='Example: Coffee shop storefront with a large window sign reading "Fresh Roasted Daily". A chalkboard menu displays "Today&apos;s Special: Lavender Latte"...'
            value={prompt}
            onChange={e => onPromptChange(e.target.value)}
          />
          <Button
            isIconOnly
            className='absolute top-1 right-1 z-10'
            isLoading={isGeneratingExample}
            size='sm'
            title='Generate a random example prompt'
            variant='light'
            onPress={generateRandomExample}
          >
            <RefreshIcon />
          </Button>
        </div>

        <div className='flex flex-col gap-3'>
          <p className='text-sm font-medium text-foreground'>💡 Tips for better results:</p>
          <ul className='text-sm text-default-600 space-y-1 pl-4'>
            <li>• Be specific about text content (use quotes for exact text)</li>
            <li>• Mention text placement (window sign, poster, banner, etc.)</li>
            <li>• Describe the scene setting (storefront, office, restaurant, etc.)</li>
            <li>• Include details about style and colors if desired</li>
          </ul>
        </div>

        {error && (
          <Card className='border-danger-200 bg-danger-50'>
            <CardBody className='text-center'>
              <p className='text-danger text-sm'>{error}</p>
            </CardBody>
          </Card>
        )}
      </CardBody>
    </Card>
  );
}