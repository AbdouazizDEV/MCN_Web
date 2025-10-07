'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ArrowLeft, 
  Heart, 
  Volume2, 
  Share2, 
  Download,
  Info,
  Calendar,
  MapPin,
  Tag
} from 'lucide-react';
import { Artwork } from '@/core/entities/Artwork';

// Mock data - En production, ceci viendrait de votre API
const mockArtwork: Artwork = {
  id: '1',
  title: 'Masque Traditionnel',
  descriptions: {
    fr: 'Un masque traditionnel africain datant du 19ème siècle, représentant les esprits ancestraux. Ce masque était utilisé lors des cérémonies rituelles pour communiquer avec les ancêtres et invoquer leur protection sur la communauté. La sculpture révèle une maîtrise artistique exceptionnelle dans la représentation des traits humains stylisés.',
    en: 'A traditional African mask from the 19th century, representing ancestral spirits. This mask was used during ritual ceremonies to communicate with ancestors and invoke their protection over the community. The sculpture reveals exceptional artistic mastery in the representation of stylized human features.',
    wo: 'Jaan bu wër bu ñuul bu ñuy jëf ci jamono ju 19e, miy wone ñuñu rab yu ndëkk. Jaan bi dañu koo jëf ci mboolooy ndëkk ngir wax ak ñuñu rab ak ñuñu rab tàngal mbooloo mi. Jëfiin bi wone jëfiin bu metti ci wone nit ñi ci lu ñu jëf.',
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
    fr: 'Ce masque revêt une importance capitale dans la culture traditionnelle africaine. Il servait de pont entre le monde visible et invisible, permettant aux vivants de communiquer avec leurs ancêtres. Chaque détail de la sculpture a une signification symbolique profonde.',
    en: 'This mask holds paramount importance in traditional African culture. It served as a bridge between the visible and invisible worlds, allowing the living to communicate with their ancestors. Every detail of the sculpture has deep symbolic meaning.',
    wo: 'Jaan bi am na ci jamono ju ñuul ju Afrig lu metti. Dañu koo jëf ngir ñëw ci àdduna si ñu gis ak àdduna si ñu gisul, ngir ñi ñu jëkk a wax ak ñuñu rab. Képp kàddu ci jëfiin bi am na mbir mi am.',
  },
  materials: ['Bois de fromager', 'Fibres de raphia', 'Pigments naturels', 'Coquillages'],
  dimensions: { height: 45, width: 30, depth: 20, unit: 'cm' },
  category: 'sculpture',
  tags: ['rituel', 'ancêtres', 'masque', 'cérémonie'],
  qrCode: 'MCN:ARTWORK:1',
  isFeatured: true,
  createdAt: new Date(),
  updatedAt: new Date(),
};

export default function ArtworkDetailPage() {
  const params = useParams();
  const router = useRouter();
  const artworkId = params.id as string;
  
  const [currentLanguage, setCurrentLanguage] = useState<'fr' | 'en' | 'wo'>('fr');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [artwork, setArtwork] = useState<Artwork | null>(null);

  useEffect(() => {
    // En production, récupérer l'œuvre depuis l'API
    setArtwork(mockArtwork);
  }, [artworkId]);

  const handlePlayAudio = () => {
    setIsPlayingAudio(!isPlayingAudio);
    // Logique de lecture audio ici
  };

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
    // Logique pour ajouter/retirer des favoris
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: artwork?.title,
        text: artwork?.descriptions[currentLanguage],
        url: window.location.href,
      });
    } else {
      // Fallback pour les navigateurs qui ne supportent pas Web Share API
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (!artwork) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded mb-6"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  const description = artwork.descriptions[currentLanguage];
  const culturalSignificance = artwork.culturalSignificance[currentLanguage];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Navigation */}
      <div className="mb-6">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour au catalogue
          </Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Image */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg">
            <Image
              src={artwork.imageUrl}
              alt={artwork.title}
              fill
              className="object-cover"
              priority
            />
          </div>
          
          {/* Actions */}
          <div className="flex gap-3">
            <Button
              onClick={handlePlayAudio}
              variant={isPlayingAudio ? "default" : "outline"}
              className="flex-1"
            >
              <Volume2 className="h-4 w-4 mr-2" />
              {isPlayingAudio ? 'Arrêter' : 'Écouter'} l'audio guide
            </Button>
            
            <Button
              onClick={handleToggleFavorite}
              variant={isFavorite ? "default" : "outline"}
              size="icon"
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
            </Button>
            
            <Button onClick={handleShare} variant="outline" size="icon">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Informations */}
        <div className="space-y-6">
          {/* Titre et métadonnées */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {artwork.title}
            </h1>
            
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {artwork.period}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {artwork.origin}
              </div>
              <div className="flex items-center gap-1">
                <Tag className="h-4 w-4" />
                {artwork.category}
              </div>
            </div>
          </div>

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5" />
                Description
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                {description}
              </p>
            </CardContent>
          </Card>

          {/* Signification culturelle */}
          <Card>
            <CardHeader>
              <CardTitle>Signification culturelle</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">
                {culturalSignificance}
              </p>
            </CardContent>
          </Card>

          {/* Détails techniques */}
          <Card>
            <CardHeader>
              <CardTitle>Détails techniques</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-sm text-gray-600 mb-2">Matériaux</h4>
                <div className="flex flex-wrap gap-2">
                  {artwork.materials.map((material, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {material}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-sm text-gray-600 mb-2">Dimensions</h4>
                <p className="text-gray-700">
                  {artwork.dimensions.height} × {artwork.dimensions.width} × {artwork.dimensions.depth || 0} {artwork.dimensions.unit}
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-sm text-gray-600 mb-2">Mots-clés</h4>
                <div className="flex flex-wrap gap-2">
                  {artwork.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* QR Code */}
          <Card>
            <CardHeader>
              <CardTitle>QR Code de l'œuvre</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Code QR pour cette œuvre :
              </p>
              <div className="bg-gray-100 p-3 rounded-md font-mono text-sm">
                {artwork.qrCode}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

