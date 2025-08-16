import Replicate from 'replicate';

export type QwenImageParams = {
  prompt: string;
  aspectRatio?: '1:1' | '16:9' | '9:16' | '4:3' | '3:4';
  imageSize?: 'optimize_for_quality' | 'optimize_for_speed';
  goFast?: boolean;
  guidance?: number;
  numInferenceSteps?: number;
  enhancePrompt?: boolean;
  negativePrompt?: string;
  outputFormat?: 'webp' | 'jpg' | 'png';
  outputQuality?: number;
};

export type QwenImageResult = {
  requestId: string;
  images: { url: string }[];
};

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

export async function generateWithReplicate(
  params: QwenImageParams
): Promise<QwenImageResult> {
  const {
    prompt,
    aspectRatio = '16:9',
    imageSize = 'optimize_for_quality',
    goFast = true,
    guidance = 4,
    numInferenceSteps = 50,
    enhancePrompt = false,
    negativePrompt = '',
    outputFormat = 'webp',
    outputQuality = 80,
  } = params;

  const input = {
    prompt,
    go_fast: goFast,
    guidance,
    image_size: imageSize,
    aspect_ratio: aspectRatio,
    output_format: outputFormat,
    enhance_prompt: enhancePrompt,
    output_quality: outputQuality,
    negative_prompt: negativePrompt,
    num_inference_steps: numInferenceSteps,
  };

  const output = await replicate.run('qwen/qwen-image', { input }) as string[];

  // Convert Replicate output format to our standard format
  const images = output.map((url: string) => ({ url }));

  return {
    requestId: `replicate-${Date.now()}`,
    images,
  };
}