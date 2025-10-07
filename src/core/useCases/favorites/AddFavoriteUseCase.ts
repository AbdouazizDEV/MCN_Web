import { IUserRepository } from '@/core/repositories/IUserRepository';

export class AddFavoriteUseCase {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: string, artworkId: string): Promise<void> {
    // 1. Vérifier que l'utilisateur existe
    const user = await this.userRepository.getById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // 2. Vérifier que l'œuvre n'est pas déjà en favori
    if (user.favorites.includes(artworkId)) {
      throw new Error('Artwork already in favorites');
    }

    // 3. Ajouter aux favoris
    await this.userRepository.addFavorite(userId, artworkId);
  }
}

