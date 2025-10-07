import { IArtworkRepository } from '@/core/repositories/IArtworkRepository';
import { Artwork } from '@/core/entities/Artwork';
import { SupportedLanguage } from '@/core/entities/Language';

export interface SearchFilters {
  category?: string;
  period?: string;
  origin?: string;
  materials?: string[];
  isFeatured?: boolean;
}

export class SearchArtworksUseCase {
  constructor(private artworkRepository: IArtworkRepository) {}

  async execute(
    query: string,
    language: SupportedLanguage,
    filters?: SearchFilters,
    limit = 20,
    offset = 0
  ): Promise<Artwork[]> {
    // 1. Recherche textuelle
    let artworks = await this.artworkRepository.search(query, language);

    // 2. Appliquer les filtres
    if (filters) {
      artworks = this.applyFilters(artworks, filters);
    }

    // 3. Limiter et paginer
    return artworks.slice(offset, offset + limit);
  }

  private applyFilters(artworks: Artwork[], filters: SearchFilters): Artwork[] {
    return artworks.filter(artwork => {
      if (filters.category && artwork.category !== filters.category) {
        return false;
      }
      
      if (filters.period && !artwork.period.toLowerCase().includes(filters.period.toLowerCase())) {
        return false;
      }
      
      if (filters.origin && !artwork.origin.toLowerCase().includes(filters.origin.toLowerCase())) {
        return false;
      }
      
      if (filters.materials && filters.materials.length > 0) {
        const hasMatchingMaterial = filters.materials.some(material =>
          artwork.materials.some(artworkMaterial =>
            artworkMaterial.toLowerCase().includes(material.toLowerCase())
          )
        );
        if (!hasMatchingMaterial) return false;
      }
      
      if (filters.isFeatured !== undefined && artwork.isFeatured !== filters.isFeatured) {
        return false;
      }
      
      return true;
    });
  }
}

