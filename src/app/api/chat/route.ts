import { NextRequest, NextResponse } from 'next/server';
import { OpenAIRepository } from '@/infrastructure/repositories/OpenAIRepository';
import { ChatWithAIUseCase } from '@/core/useCases/chat/ChatWithAIUseCase';
import { ChatMessage } from '@/core/entities/ChatMessage';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, conversationHistory, language = 'fr', artworkId } = body;

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Initialiser les repositories et use cases
    const aiRepository = new OpenAIRepository();
    const chatUseCase = new ChatWithAIUseCase(aiRepository);

    // Mapper l'historique de conversation
    const history: ChatMessage[] = conversationHistory?.map((msg: any) => ({
      id: msg.id || `msg_${Date.now()}_${Math.random()}`,
      content: msg.content,
      role: msg.role,
      artworkId: msg.artworkId,
      timestamp: new Date(msg.timestamp || Date.now()),
      language: msg.language || language,
    })) || [];

    // Générer la réponse
    const response = await chatUseCase.execute(
      message,
      history,
      language,
      artworkId
    );

    return NextResponse.json({
      success: true,
      data: {
        response: response.content,
        suggestions: response.suggestions,
        confidence: response.confidence,
      },
    });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { 
        error: 'Erreur interne du serveur',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

