import { IArtworkRepository } from '@/core/repositories/IArtworkRepository';
import { Artwork } from '@/core/entities/Artwork';
import { supabase } from '@/lib/supabase';

export class SupabaseArtworkRepository implements IArtworkRepository {
  async getById(id: string): Promise<Artwork | null> {
    const { data, error } = await supabase
      .from('artworks')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching artwork:', error);
      return null;
    }

    return this.mapToEntity(data);
  }

  async getAll(limit = 50, offset = 0): Promise<Artwork[]> {
    const { data, error } = await supabase
      .from('artworks')
      .select('*')
      .range(offset, offset + limit - 1)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching artworks:', error);
      return [];
    }

    return data.map(this.mapToEntity);
  }

  async search(query: string, language: string): Promise<Artwork[]> {
    const { data, error } = await supabase
      .from('artworks')
      .select('*')
      .or(`title.ilike.%${query}%,descriptions->${language}.ilike.%${query}%`)
      .limit(20);

    if (error) {
      console.error('Error searching artworks:', error);
      return [];
    }

    return data.map(this.mapToEntity);
  }

  async getFeatured(): Promise<Artwork[]> {
    const { data, error } = await supabase
      .from('artworks')
      .select('*')
      .eq('is_featured', true)
      .limit(10);

    if (error) return [];
    return data.map(this.mapToEntity);
  }

  async getByCategory(category: string): Promise<Artwork[]> {
    const { data, error } = await supabase
      .from('artworks')
      .select('*')
      .eq('category', category);

    if (error) return [];
    return data.map(this.mapToEntity);
  }

  private mapToEntity(data: any): Artwork {
    return {
      id: data.id,
      title: data.title,
      descriptions: data.descriptions,
      imageUrl: data.image_url,
      audioUrls: data.audio_urls,
      videoUrl: data.video_url,
      period: data.period,
      origin: data.origin,
      culturalSignificance: data.cultural_significance,
      materials: data.materials,
      dimensions: data.dimensions,
      category: data.category,
      tags: data.tags || [],
      qrCode: `MCN:ARTWORK:${data.id}`,
      isFeatured: data.is_featured,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at),
    };
  }
}

