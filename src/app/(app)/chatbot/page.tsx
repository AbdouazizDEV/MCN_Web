'use client';

import { useState } from 'react';
import { ChatInterface } from '@/components/chat/ChatInterface';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, MessageCircle, Sparkles, Globe } from 'lucide-react';
import Link from 'next/link';

export default function ChatbotPage() {
  const [currentLanguage, setCurrentLanguage] = useState<'fr' | 'en' | 'wo'>('fr');

  const languages = [
    { code: 'fr' as const, name: 'Français', flag: '🇫🇷' },
    { code: 'en' as const, name: 'English', flag: '🇺🇸' },
    { code: 'wo' as const, name: 'Wolof', flag: '🇸🇳' },
  ];

  const quickQuestions = {
    fr: [
      "Qu'est-ce que le Musée des Civilisations Noires ?",
      "Pouvez-vous me parler de l'art traditionnel africain ?",
      "Quels sont les matériaux utilisés dans les sculptures ?",
      "Quelle est l'histoire des masques africains ?",
    ],
    en: [
      "What is the Museum of Black Civilizations?",
      "Can you tell me about traditional African art?",
      "What materials are used in sculptures?",
      "What is the history of African masks?",
    ],
    wo: [
      "Museum bi ñu ñuul lanu?",
      "Dinaa ma wax ci jëfi Afrig?",
      "Luy jëfandikoo ci jëfiin yi?",
      "Taariix bi ci jaany yi lanu?",
    ],
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour à l'accueil
          </Button>
        </Link>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
              <MessageCircle className="h-8 w-8 text-primary" />
              Chat avec Griot
            </h1>
            <p className="text-gray-600">
              Votre guide IA personnel pour découvrir le Musée des Civilisations Noires
            </p>
          </div>
          
          {/* Language Selector */}
          <div className="flex gap-2">
            {languages.map((lang) => (
              <Button
                key={lang.code}
                variant={currentLanguage === lang.code ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentLanguage(lang.code)}
                className="flex items-center gap-2"
              >
                <span>{lang.flag}</span>
                <span className="hidden sm:inline">{lang.name}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Chat Interface */}
        <div className="lg:col-span-2">
          <ChatInterface
            language={currentLanguage}
          />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* About Griot */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                À propos de Griot
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Griot est votre assistant IA spécialisé dans l'art et la culture africaine. 
                Il peut vous aider à comprendre les œuvres, leur contexte historique et culturel.
              </p>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Disponible 24h/24
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-3 w-3" />
                  Multilingue (FR, EN, WO)
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Questions */}
          <Card>
            <CardHeader>
              <CardTitle>Questions rapides</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {quickQuestions[currentLanguage].map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="w-full text-left justify-start h-auto p-3"
                    onClick={() => {
                      // Simuler un clic sur une question rapide
                      const chatInput = document.querySelector('input[placeholder*="Posez votre question"]') as HTMLInputElement;
                      if (chatInput) {
                        chatInput.value = question;
                        chatInput.dispatchEvent(new Event('input', { bubbles: true }));
                      }
                    }}
                  >
                    <span className="text-sm">{question}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card>
            <CardHeader>
              <CardTitle>Conseils</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">💡 Soyez spécifique</h4>
                  <p>Plus votre question est précise, meilleure sera la réponse.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">🎨 Mentionnez l'œuvre</h4>
                  <p>Si vous regardez une œuvre spécifique, mentionnez-la pour un contexte précis.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">📚 Explorez</h4>
                  <p>N'hésitez pas à poser des questions sur l'histoire, les techniques ou la culture.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

