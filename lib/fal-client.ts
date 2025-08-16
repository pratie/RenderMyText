export type FluxStyle = 'AUTO' | 'REALISTIC' | 'FICTION';
export type ImageSize = 'square_hd' | 'portrait_16_9' | 'landscape_16_9';

export type FalGenerationParams = {
  prompt: string;
  numImages: number; // 1-4
  referenceImageUrl?: string;
  imageSize?: ImageSize;
  style?: FluxStyle;
  renderingSpeed?: 'BALANCED' | 'QUALITY' | 'TURBO';
};

export type FalGenerationResult = {
  requestId: string;
  images: { url: string }[];
};

import { fal } from '@fal-ai/client';

fal.config({
  proxyUrl: '/api/fal/proxy',
});

export async function uploadToFal(file: File): Promise<string> {
  const url = await fal.storage.upload(file);

  return url as string;
}

export async function generateWithFal(
  params: FalGenerationParams,
  onProgress?: (log: string) => void
): Promise<FalGenerationResult> {
  const {
    prompt,
    numImages,
    referenceImageUrl,
    imageSize = 'square_hd',
    style = 'AUTO',
    renderingSpeed = 'BALANCED',
  } = params;

  const result = await fal.subscribe('fal-ai/qwen-image', {
    input: {
      prompt,
    },
    logs: Boolean(onProgress),
    onQueueUpdate: update => {
      if (update.status === 'IN_PROGRESS' && onProgress) {
        update.logs.map(l => l.message).forEach(onProgress);
      }
    },
  });

  // Handle flux response format - may return a single image or array
  const resultData = result?.data;
  let images: { url: string }[] = [];
  
  if ((resultData as any)?.image_url) {
    // Single image response
    images = [{ url: (resultData as any).image_url }];
  } else if ((resultData as any)?.images) {
    // Multiple images response
    images = (resultData as any).images.map((img: { url: string }) => ({
      url: img.url,
    }));
  } else if ((resultData as any)?.url) {
    // Alternative single image format
    images = [{ url: (resultData as any).url }];
  }

  return { requestId: String(result.requestId), images };
}
