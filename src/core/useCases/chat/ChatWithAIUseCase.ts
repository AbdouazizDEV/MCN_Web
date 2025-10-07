import { IAIRepository } from '@/core/repositories/IAIRepository';
import { ChatMessage, AIResponse } from '@/core/entities/ChatMessage';
import { SupportedLanguage } from '@/core/entities/Language';

export class ChatWithAIUseCase {
  constructor(private aiRepository: IAIRepository) {}

  async execute(
    userMessage: string,
    conversationHistory: ChatMessage[],
    language: SupportedLanguage,
    artworkId?: string
  ): Promise<AIResponse> {
    // 1. Créer le message utilisateur
    const newUserMessage: ChatMessage = {
      id: this.generateMessageId(),
      content: userMessage,
      role: 'user',
      artworkId,
      timestamp: new Date(),
      language,
    };

    // 2. Ajouter à l'historique
    const updatedHistory = [...conversationHistory, newUserMessage];

    // 3. Générer la réponse IA
    const aiResponse = await this.aiRepository.generateResponse(
      updatedHistory,
      {
        artworkId,
        language,
      }
    );

    return aiResponse;
  }

  private generateMessageId(): string {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

