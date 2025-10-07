export interface IStorageRepository {
  // Cache des œuvres hors ligne
  saveArtworkOffline(artworkId: string, data: any): Promise<void>;
  getOfflineArtwork(artworkId: string): Promise<any | null>;
  removeOfflineArtwork(artworkId: string): Promise<void>;
  getAllOfflineArtworks(): Promise<string[]>;
  
  // Cache des fichiers audio/vidéo
  saveMediaOffline(url: string, data: Blob): Promise<void>;
  getOfflineMedia(url: string): Promise<Blob | null>;
  removeOfflineMedia(url: string): Promise<void>;
  
  // Préférences utilisateur
  saveUserPreferences(preferences: any): Promise<void>;
  getUserPreferences(): Promise<any | null>;
  
  // Données de session
  saveSessionData(key: string, data: any): Promise<void>;
  getSessionData(key: string): Promise<any | null>;
  removeSessionData(key: string): Promise<void>;
}

