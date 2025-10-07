'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { QRScanner } from '@/components/qr/QRScanner';
import { ArtworkCard } from '@/components/artwork/ArtworkCard';
import { 
  QrCode, 
  Search, 
  Globe, 
  Headphones, 
  Camera,
  Star,
  Users,
  Award
} from 'lucide-react';
import Link from 'next/link';
import { Artwork } from '@/core/entities/Artwork';

// Données mockées pour la démo
const featuredArtworks: Artwork[] = [
  {
    id: '1',
    title: 'Masque Traditionnel',
    descriptions: {
      fr: 'Un masque traditionnel africain datant du 19ème siècle, représentant les esprits ancestraux.',
      en: 'A traditional African mask from the 19th century, representing ancestral spirits.',
      wo: 'Jaan bu wër bu ñuul bu ñuy jëf ci jamono ju 19e, miy wone ñuñu rab yu ndëkk.',
    },
    imageUrl: '/images/mask.jpg',
    audioUrls: {
      fr: '/audio/mask-fr.mp3',
      en: '/audio/mask-en.mp3',
      wo: '/audio/mask-wo.mp3',
    },
    period: '19ème siècle',
    origin: 'Afrique de l\'Ouest',
    culturalSignificance: {
      fr: 'Ce masque était utilisé lors des cérémonies rituelles pour communiquer avec les ancêtres.',
      en: 'This mask was used during ritual ceremonies to communicate with ancestors.',
      wo: 'Jaan bi dañu koo jëf ci mboolooy ndëkk ngir wax ak ñuñu rab.',
    },
    materials: ['Bois', 'Fibres naturelles', 'Pigments'],
    dimensions: { height: 45, width: 30, depth: 20, unit: 'cm' },
    category: 'sculpture',
    tags: ['rituel', 'ancêtres', 'masque'],
    qrCode: 'MCN:ARTWORK:1',
    isFeatured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    title: 'Statue de la Mère',
    descriptions: {
      fr: 'Représentation de la maternité dans l\'art traditionnel africain.',
      en: 'Representation of motherhood in traditional African art.',
      wo: 'Wone ndey ak doom ci jëfi Afrig.',
    },
    imageUrl: '/images/mother-statue.jpg',
    audioUrls: {
      fr: '/audio/mother-fr.mp3',
      en: '/audio/mother-en.mp3',
      wo: '/audio/mother-wo.mp3',
    },
    period: '18ème siècle',
    origin: 'Côte d\'Ivoire',
    culturalSignificance: {
      fr: 'Symbole de fertilité et de protection familiale.',
      en: 'Symbol of fertility and family protection.',
      wo: 'Màggal ngërëm ak tàngal waa kër.',
    },
    materials: ['Bois dur', 'Métal'],
    dimensions: { height: 65, width: 25, depth: 25, unit: 'cm' },
    category: 'sculpture',
    tags: ['maternité', 'fertilité', 'protection'],
    qrCode: 'MCN:ARTWORK:2',
    isFeatured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export default function HomePage() {
  const [showScanner, setShowScanner] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<'fr' | 'en' | 'wo'>('fr');

  const handleQRScan = (data: string) => {
    console.log('QR Code scanné:', data);
    // Rediriger vers l'œuvre
    if (data.startsWith('MCN:ARTWORK:')) {
      const artworkId = data.split(':')[2];
      window.location.href = `/artwork/${artworkId}`;
    }
  };

  const handleQRError = (error: string) => {
    console.error('Erreur de scan:', error);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Bienvenue au{' '}
            <span className="text-primary">MCN Xperience</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Découvrez le Musée des Civilisations Noires avec une expérience numérique immersive. 
            Scannez, explorez et apprenez avec notre guide intelligent.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => setShowScanner(true)}
              className="flex items-center gap-2"
            >
              <QrCode className="h-5 w-5" />
              Scanner une œuvre
            </Button>
            <Link href="/artwork">
              <Button size="lg" variant="outline" className="flex items-center gap-2">
                <Search className="h-5 w-5" />
                Explorer le catalogue
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Découvrez nos fonctionnalités
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <QrCode className="h-12 w-12 mx-auto text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Scan QR</h3>
                <p className="text-muted-foreground">
                  Scannez les QR codes pour accéder instantanément aux informations des œuvres
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Headphones className="h-12 w-12 mx-auto text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Audio Guide</h3>
                <p className="text-muted-foreground">
                  Écoutez les descriptions en français, anglais ou wolof
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Globe className="h-12 w-12 mx-auto text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Multilingue</h3>
                <p className="text-muted-foreground">
                  Disponible en 3 langues pour une expérience inclusive
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Camera className="h-12 w-12 mx-auto text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Réalité Augmentée</h3>
                <p className="text-muted-foreground">
                  Superposez des informations sur les œuvres via AR
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Artworks */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Œuvres à la une
            </h2>
            <Link href="/artwork">
              <Button variant="outline">
                Voir tout le catalogue
              </Button>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredArtworks.map((artwork) => (
              <ArtworkCard
                key={artwork.id}
                artwork={artwork}
                language={currentLanguage}
                onToggleFavorite={(id) => console.log('Toggle favorite:', id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* QR Scanner Modal */}
      {showScanner && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="text-lg font-semibold">Scanner QR Code</h3>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowScanner(false)}
              >
                ✕
              </Button>
            </div>
            <div className="p-4">
              <QRScanner
                onScan={handleQRScan}
                onError={handleQRError}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

