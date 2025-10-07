import { Artwork } from '../entities/Artwork';

export interface IArtworkRepository {
  getById(id: string): Promise<Artwork | null>;
  getAll(limit?: number, offset?: number): Promise<Artwork[]>;
  search(query: string, language: string): Promise<Artwork[]>;
  getFeatured(): Promise<Artwork[]>;
  getByCategory(category: string): Promise<Artwork[]>;
}

