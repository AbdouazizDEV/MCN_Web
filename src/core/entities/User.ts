export interface User {
  id: string;
  email: string;
  name: string;
  preferredLanguage: 'fr' | 'en' | 'wo';
  favorites: string[]; // IDs des œuvres favorites
  history: UserHistoryItem[];
  isAnonymous: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserHistoryItem {
  artworkId: string;
  visitedAt: Date;
  scanMethod: 'qr' | 'search' | 'direct';
}

export interface UserPreferences {
  language: 'fr' | 'en' | 'wo';
  audioEnabled: boolean;
  notificationsEnabled: boolean;
  darkMode: boolean;
  offlineMode: boolean;
}

