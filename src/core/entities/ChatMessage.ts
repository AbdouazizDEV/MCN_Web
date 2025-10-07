export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  artworkId?: string; // Optionnel, pour contextualiser avec une œuvre
  timestamp: Date;
  language: 'fr' | 'en' | 'wo';
}

export interface ChatSession {
  id: string;
  userId: string;
  messages: ChatMessage[];
  artworkContext?: string; // ID de l'œuvre en contexte
  createdAt: Date;
  updatedAt: Date;
}

export interface AIResponse {
  content: string;
  suggestions?: string[];
  relatedArtworks?: string[];
  confidence: number; // 0-1
}

