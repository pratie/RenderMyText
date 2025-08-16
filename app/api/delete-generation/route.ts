import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export async function DELETE(request: NextRequest) {
  try {
    // Get session from auth
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { itemId } = body;

    if (!itemId) {
      return NextResponse.json({ error: 'Item ID is required' }, { status: 400 });
    }

    // Parse itemId to get generation ID (format: "generationId-imageIndex")
    const generationId = itemId.split('-')[0];

    // Verify the generation belongs to the user and delete it
    const deletedGeneration = await prisma.generation.deleteMany({
      where: {
        id: generationId,
        userId: session.user.id,
      },
    });

    if (deletedGeneration.count === 0) {
      return NextResponse.json(
        { error: 'Generation not found or not authorized' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete generation error:', error);
    return NextResponse.json(
      { error: 'Failed to delete generation' },
      { status: 500 }
    );
  }
}