import { ChatMessage, AIResponse } from '../entities/ChatMessage';

export interface IAIRepository {
  generateResponse(
    messages: ChatMessage[],
    context?: {
      artworkId?: string;
      language: 'fr' | 'en' | 'wo';
    }
  ): Promise<AIResponse>;
  
  generateArtworkDescription(
    artworkId: string,
    language: 'fr' | 'en' | 'wo'
  ): Promise<string>;
  
  generateAudioTranscript(audioUrl: string): Promise<string>;
}

