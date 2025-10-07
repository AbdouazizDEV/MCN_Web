import { User, UserHistoryItem, UserPreferences } from '../entities/User';

export interface IUserRepository {
  getById(id: string): Promise<User | null>;
  getByEmail(email: string): Promise<User | null>;
  create(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User>;
  update(id: string, updates: Partial<User>): Promise<User>;
  delete(id: string): Promise<void>;
  addFavorite(userId: string, artworkId: string): Promise<void>;
  removeFavorite(userId: string, artworkId: string): Promise<void>;
  addToHistory(userId: string, historyItem: UserHistoryItem): Promise<void>;
  updatePreferences(userId: string, preferences: UserPreferences): Promise<void>;
}

