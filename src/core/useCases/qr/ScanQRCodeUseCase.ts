import { IArtworkRepository } from '@/core/repositories/IArtworkRepository';
import { Artwork } from '@/core/entities/Artwork';

export class ScanQRCodeUseCase {
  constructor(private artworkRepository: IArtworkRepository) {}

  async execute(qrCodeData: string): Promise<Artwork> {
    // 1. Valider le format du QR code
    const artworkId = this.parseQRCode(qrCodeData);
    
    // 2. Récupérer l'œuvre depuis le repository
    const artwork = await this.artworkRepository.getById(artworkId);
    
    if (!artwork) {
      throw new Error('Artwork not found');
    }
    
    // 3. Logger l'événement (analytics)
    // await this.analyticsService.trackScan(artworkId);
    
    return artwork;
  }

  private parseQRCode(qrCode: string): string {
    // Format attendu: "MCN:ARTWORK:123456"
    const parts = qrCode.split(':');
    
    if (parts.length !== 3 || parts[0] !== 'MCN' || parts[1] !== 'ARTWORK') {
      throw new Error('Invalid QR code format. Expected: MCN:ARTWORK:ID');
    }
    
    return parts[2];
  }
}

