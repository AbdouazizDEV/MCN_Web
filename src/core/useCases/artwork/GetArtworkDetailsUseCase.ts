import { IArtworkRepository } from '@/core/repositories/IArtworkRepository';
import { IUserRepository } from '@/core/repositories/IUserRepository';
import { Artwork } from '@/core/entities/Artwork';
import { UserHistoryItem } from '@/core/entities/User';

export class GetArtworkDetailsUseCase {
  constructor(
    private artworkRepository: IArtworkRepository,
    private userRepository: IUserRepository
  ) {}

  async execute(
    artworkId: string, 
    userId?: string,
    scanMethod: 'qr' | 'search' | 'direct' = 'direct'
  ): Promise<Artwork> {
    // 1. Récupérer l'œuvre
    const artwork = await this.artworkRepository.getById(artworkId);
    
    if (!artwork) {
      throw new Error('Artwork not found');
    }

    // 2. Ajouter à l'historique si utilisateur connecté
    if (userId) {
      const historyItem: UserHistoryItem = {
        artworkId,
        visitedAt: new Date(),
        scanMethod,
      };
      
      await this.userRepository.addToHistory(userId, historyItem);
    }

    return artwork;
  }
}

