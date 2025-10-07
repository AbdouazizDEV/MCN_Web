import { NextRequest, NextResponse } from 'next/server';
import { SupabaseArtworkRepository } from '@/infrastructure/repositories/SupabaseArtworkRepository';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');
    const category = searchParams.get('category');
    const featured = searchParams.get('featured') === 'true';

    const repository = new SupabaseArtworkRepository();

    let artworks;
    if (category) {
      artworks = await repository.getByCategory(category);
    } else if (featured) {
      artworks = await repository.getFeatured();
    } else {
      artworks = await repository.getAll(limit, offset);
    }

    return NextResponse.json({
      success: true,
      data: artworks,
      pagination: {
        limit,
        offset,
        total: artworks.length,
      },
    });

  } catch (error) {
    console.error('Artworks API error:', error);
    return NextResponse.json(
      { 
        error: 'Erreur lors de la récupération des œuvres',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

