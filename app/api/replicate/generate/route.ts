import { NextRequest, NextResponse } from 'next/server';
import Replicate from 'replicate';

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, aspectRatio, goFast, guidance } = body;

    // Validate required fields
    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Prompt is required and must be a string' },
        { status: 400 }
      );
    }

    // Check if Replicate token is available
    if (!process.env.REPLICATE_API_TOKEN) {
      return NextResponse.json(
        { error: 'Replicate API token not configured' },
        { status: 500 }
      );
    }

    const input = {
      prompt,
      go_fast: goFast !== false,
      guidance: guidance || 4,
      aspect_ratio: aspectRatio || '16:9',
      output_format: 'png', // Changed from webp to png as requested
      enhance_prompt: false,
      output_quality: 90, // Higher quality for PNG
      num_inference_steps: 50,
    };

    const output = await replicate.run('qwen/qwen-image', { input });

    // Convert to our standard format - Replicate returns ReadableStream objects with .url() method
    let images: { url: string }[] = [];
    
    if (Array.isArray(output)) {
      // Handle array of Replicate output objects (ReadableStreams)
      images = output
        .filter(item => item && typeof item === 'object' && 'url' in item && typeof (item as any).url === 'function')
        .map((item: any) => ({ url: item.url().href })); // Get href from URL object
    } else if (output && typeof output === 'object' && 'url' in output && typeof (output as any).url === 'function') {
      // Handle single Replicate output object
      images = [{ url: (output as any).url().href }]; // Get href from URL object
    }

    const result = {
      requestId: `replicate-${Date.now()}`,
      images,
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error('Replicate generation error:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to generate image with Replicate',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}