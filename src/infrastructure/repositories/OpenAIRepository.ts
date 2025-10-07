import { IAIRepository } from '@/core/repositories/IAIRepository';
import { ChatMessage, AIResponse } from '@/core/entities/ChatMessage';
import { SupportedLanguage } from '@/core/entities/Language';

export class OpenAIRepository implements IAIRepository {
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY!;
    if (!this.apiKey) {
      throw new Error('OPENAI_API_KEY is required');
    }
  }

  async generateResponse(
    messages: ChatMessage[],
    context?: {
      artworkId?: string;
      language: SupportedLanguage;
    }
  ): Promise<AIResponse> {
    try {
      const systemPrompt = this.buildSystemPrompt(context);
      
      const openAIMessages = [
        { role: 'system', content: systemPrompt },
        ...messages.map(msg => ({
          role: msg.role,
          content: msg.content,
        })),
      ];

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: openAIMessages,
          max_tokens: 500,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content || 'Désolé, je n\'ai pas pu générer de réponse.';

      return {
        content,
        confidence: 0.9,
        suggestions: this.generateSuggestions(context?.language || 'fr'),
      };
    } catch (error) {
      console.error('Error generating AI response:', error);
      return {
        content: 'Désolé, je rencontre un problème technique. Pouvez-vous reformuler votre question ?',
        confidence: 0.1,
      };
    }
  }

  async generateArtworkDescription(
    artworkId: string,
    language: SupportedLanguage
  ): Promise<string> {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [
            {
              role: 'system',
              content: `Tu es un expert en art africain travaillant au Musée des Civilisations Noires. Génère une description captivante et éducative d'une œuvre d'art en ${language}.`,
            },
            {
              role: 'user',
              content: `Génère une description pour l'œuvre avec l'ID ${artworkId}.`,
            },
          ],
          max_tokens: 300,
          temperature: 0.8,
        }),
      });

      const data = await response.json();
      return data.choices[0]?.message?.content || 'Description non disponible.';
    } catch (error) {
      console.error('Error generating artwork description:', error);
      return 'Description non disponible.';
    }
  }

  async generateAudioTranscript(audioUrl: string): Promise<string> {
    try {
      // Pour l'instant, retourner une transcription mockée
      // En production, utiliser l'API Whisper d'OpenAI
      return 'Transcription audio non disponible pour le moment.';
    } catch (error) {
      console.error('Error generating audio transcript:', error);
      return 'Transcription non disponible.';
    }
  }

  private buildSystemPrompt(context?: {
    artworkId?: string;
    language: SupportedLanguage;
  }): string {
    const languageNames = {
      fr: 'français',
      en: 'anglais',
      wo: 'wolof',
    };

    let prompt = `Tu es Griot, l'assistant IA du Musée des Civilisations Noires (MCN). 
Tu es un guide expert en art et culture africaine. Réponds en ${languageNames[context?.language || 'fr']}.

Ton rôle :
- Expliquer les œuvres d'art et leur contexte culturel
- Partager l'histoire des civilisations africaines
- Répondre aux questions sur les techniques artistiques
- Offrir une expérience éducative et engageante

Si une œuvre spécifique est mentionnée, concentre-toi sur elle. Sinon, partage des connaissances générales sur l'art africain.

Réponds de manière chaleureuse, accessible et respectueuse de la culture africaine.`;

    if (context?.artworkId) {
      prompt += `\n\nL'utilisateur fait référence à l'œuvre avec l'ID: ${context.artworkId}`;
    }

    return prompt;
  }

  private generateSuggestions(language: SupportedLanguage): string[] {
    const suggestions = {
      fr: [
        'Pouvez-vous me parler de cette œuvre ?',
        'Quelle est l\'histoire derrière cette pièce ?',
        'Quels matériaux ont été utilisés ?',
        'Quelle est la signification culturelle ?',
      ],
      en: [
        'Can you tell me about this artwork?',
        'What is the history behind this piece?',
        'What materials were used?',
        'What is the cultural significance?',
      ],
      wo: [
        'Dinaa ma wax ci jëfiin bi?',
        'Taariix bi ci jëfiin bi lanu?',
        'Luy jëfandikoo?',
        'Mbiri jamono ji lanu?',
      ],
    };

    return suggestions[language] || suggestions.fr;
  }
}

