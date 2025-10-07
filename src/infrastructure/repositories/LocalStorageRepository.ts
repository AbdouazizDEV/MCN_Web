import { IStorageRepository } from '@/core/repositories/IStorageRepository';

export class LocalStorageRepository implements IStorageRepository {
  private readonly OFFLINE_ARTWORKS_KEY = 'mcn_offline_artworks';
  private readonly OFFLINE_MEDIA_KEY = 'mcn_offline_media';
  private readonly USER_PREFERENCES_KEY = 'mcn_user_preferences';
  private readonly SESSION_DATA_PREFIX = 'mcn_session_';

  // Cache des œuvres hors ligne
  async saveArtworkOffline(artworkId: string, data: any): Promise<void> {
    try {
      const offlineArtworks = this.getOfflineArtworks();
      offlineArtworks[artworkId] = {
        ...data,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem(this.OFFLINE_ARTWORKS_KEY, JSON.stringify(offlineArtworks));
    } catch (error) {
      console.error('Error saving artwork offline:', error);
    }
  }

  async getOfflineArtwork(artworkId: string): Promise<any | null> {
    try {
      const offlineArtworks = this.getOfflineArtworks();
      return offlineArtworks[artworkId] || null;
    } catch (error) {
      console.error('Error getting offline artwork:', error);
      return null;
    }
  }

  async removeOfflineArtwork(artworkId: string): Promise<void> {
    try {
      const offlineArtworks = this.getOfflineArtworks();
      delete offlineArtworks[artworkId];
      localStorage.setItem(this.OFFLINE_ARTWORKS_KEY, JSON.stringify(offlineArtworks));
    } catch (error) {
      console.error('Error removing offline artwork:', error);
    }
  }

  async getAllOfflineArtworks(): Promise<string[]> {
    try {
      const offlineArtworks = this.getOfflineArtworks();
      return Object.keys(offlineArtworks);
    } catch (error) {
      console.error('Error getting all offline artworks:', error);
      return [];
    }
  }

  // Cache des fichiers audio/vidéo
  async saveMediaOffline(url: string, data: Blob): Promise<void> {
    try {
      const offlineMedia = this.getOfflineMedia();
      const base64 = await this.blobToBase64(data);
      offlineMedia[url] = {
        data: base64,
        type: data.type,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem(this.OFFLINE_MEDIA_KEY, JSON.stringify(offlineMedia));
    } catch (error) {
      console.error('Error saving media offline:', error);
    }
  }

  async getOfflineMedia(url: string): Promise<Blob | null> {
    try {
      const offlineMedia = this.getOfflineMedia();
      const mediaData = offlineMedia[url];
      if (!mediaData) return null;

      return this.base64ToBlob(mediaData.data, mediaData.type);
    } catch (error) {
      console.error('Error getting offline media:', error);
      return null;
    }
  }

  async removeOfflineMedia(url: string): Promise<void> {
    try {
      const offlineMedia = this.getOfflineMedia();
      delete offlineMedia[url];
      localStorage.setItem(this.OFFLINE_MEDIA_KEY, JSON.stringify(offlineMedia));
    } catch (error) {
      console.error('Error removing offline media:', error);
    }
  }

  // Préférences utilisateur
  async saveUserPreferences(preferences: any): Promise<void> {
    try {
      localStorage.setItem(this.USER_PREFERENCES_KEY, JSON.stringify(preferences));
    } catch (error) {
      console.error('Error saving user preferences:', error);
    }
  }

  async getUserPreferences(): Promise<any | null> {
    try {
      const preferences = localStorage.getItem(this.USER_PREFERENCES_KEY);
      return preferences ? JSON.parse(preferences) : null;
    } catch (error) {
      console.error('Error getting user preferences:', error);
      return null;
    }
  }

  // Données de session
  async saveSessionData(key: string, data: any): Promise<void> {
    try {
      const sessionKey = `${this.SESSION_DATA_PREFIX}${key}`;
      localStorage.setItem(sessionKey, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving session data:', error);
    }
  }

  async getSessionData(key: string): Promise<any | null> {
    try {
      const sessionKey = `${this.SESSION_DATA_PREFIX}${key}`;
      const data = localStorage.getItem(sessionKey);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error getting session data:', error);
      return null;
    }
  }

  async removeSessionData(key: string): Promise<void> {
    try {
      const sessionKey = `${this.SESSION_DATA_PREFIX}${key}`;
      localStorage.removeItem(sessionKey);
    } catch (error) {
      console.error('Error removing session data:', error);
    }
  }

  // Méthodes utilitaires privées
  private getOfflineArtworks(): Record<string, any> {
    try {
      const data = localStorage.getItem(this.OFFLINE_ARTWORKS_KEY);
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  }

  private getOfflineMedia(): Record<string, any> {
    try {
      const data = localStorage.getItem(this.OFFLINE_MEDIA_KEY);
      return data ? JSON.parse(data) : {};
    } catch {
      return {};
    }
  }

  private async blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  private base64ToBlob(base64: string, type: string): Blob {
    const byteCharacters = atob(base64.split(',')[1]);
    const byteNumbers = new Array(byteCharacters.length);
    
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type });
  }
}

