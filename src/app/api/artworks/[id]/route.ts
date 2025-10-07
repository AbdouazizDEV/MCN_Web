import { NextRequest, NextResponse } from 'next/server';
import { SupabaseArtworkRepository } from '@/infrastructure/repositories/SupabaseArtworkRepository';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        { error: 'Artwork ID is required' },
        { status: 400 }
      );
    }

    const repository = new SupabaseArtworkRepository();
    const artwork = await repository.getById(id);

    if (!artwork) {
      return NextResponse.json(
        { error: 'Artwork not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: artwork,
    });

  } catch (error) {
    console.error('Artwork API error:', error);
    return NextResponse.json(
      { 
        error: 'Erreur lors de la récupération de l\'œuvre',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

