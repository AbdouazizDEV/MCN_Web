import { IUserRepository } from '@/core/repositories/IUserRepository';

export class RemoveFavoriteUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: string, artworkId: string): Promise<void> {
    // 1. Vérifier que l'utilisateur existe
    const user = await this.userRepository.getById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // 2. Vérifier que l'œuvre est en favori
    if (!user.favorites.includes(artworkId)) {
      throw new Error('Artwork not in favorites');
    }

    // 3. Retirer des favoris
    await this.userRepository.removeFavorite(userId, artworkId);
  }
}

