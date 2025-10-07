'use client';

import { useState, useEffect } from 'react';
import { ArtworkCard } from '@/components/artwork/ArtworkCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  Star,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';
import { Artwork } from '@/core/entities/Artwork';

// Données mockées pour la démo
const mockArtworks: Artwork[] = [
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
  {
    id: '3',
    title: 'Textile Traditionnel',
    descriptions: {
      fr: 'Tissu traditionnel avec motifs géométriques symboliques.',
      en: 'Traditional fabric with symbolic geometric patterns.',
      wo: 'Lëkk bu wër bu am ay mboq bu mbir.',
    },
    imageUrl: '/images/textile.jpg',
    audioUrls: {
      fr: '/audio/textile-fr.mp3',
      en: '/audio/textile-en.mp3',
      wo: '/audio/textile-wo.mp3',
    },
    period: '20ème siècle',
    origin: 'Mali',
    culturalSignificance: {
      fr: 'Témoin de l\'art textile africain et de ses techniques ancestrales.',
      en: 'Witness to African textile art and its ancestral techniques.',
      wo: 'Wone jëfi lëkk ci Afrig ak jëfi ñuñu rab.',
    },
    materials: ['Coton', 'Teintures naturelles'],
    dimensions: { height: 150, width: 100, unit: 'cm' },
    category: 'textile',
    tags: ['tissu', 'motifs', 'géométrique'],
    qrCode: 'MCN:ARTWORK:3',
    isFeatured: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

const categories = [
  { value: 'all', label: 'Toutes les catégories' },
  { value: 'sculpture', label: 'Sculpture' },
  { value: 'painting', label: 'Peinture' },
  { value: 'textile', label: 'Textile' },
  { value: 'artifact', label: 'Artéfact' },
  { value: 'contemporary', label: 'Contemporain' },
];

export default function ArtworkCataloguePage() {
  const [artworks, setArtworks] = useState<Artwork[]>(mockArtworks);
  const [filteredArtworks, setFilteredArtworks] = useState<Artwork[]>(mockArtworks);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentLanguage, setCurrentLanguage] = useState<'fr' | 'en' | 'wo'>('fr');
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    // Filtrer les œuvres
    let filtered = artworks;

    // Filtre par recherche
    if (searchQuery) {
      filtered = filtered.filter(artwork =>
        artwork.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        artwork.descriptions[currentLanguage].toLowerCase().includes(searchQuery.toLowerCase()) ||
        artwork.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Filtre par catégorie
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(artwork => artwork.category === selectedCategory);
    }

    setFilteredArtworks(filtered);
  }, [artworks, searchQuery, selectedCategory, currentLanguage]);

  const handleToggleFavorite = (artworkId: string) => {
    setFavorites(prev => 
      prev.includes(artworkId)
        ? prev.filter(id => id !== artworkId)
        : [...prev, artworkId]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour à l'accueil
          </Button>
        </Link>
        
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Catalogue des œuvres
            </h1>
            <p className="text-gray-600">
              Découvrez la collection du Musée des Civilisations Noires
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Filtres */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher une œuvre..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Statistiques */}
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
          <span>{filteredArtworks.length} œuvre(s) trouvée(s)</span>
          {searchQuery && (
            <span>pour "{searchQuery}"</span>
          )}
          {selectedCategory !== 'all' && (
            <span>dans la catégorie "{categories.find(c => c.value === selectedCategory)?.label}"</span>
          )}
        </div>
      </div>

      {/* Grille des œuvres */}
      {filteredArtworks.length > 0 ? (
        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
          : 'space-y-4'
        }>
          {filteredArtworks.map((artwork) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              language={currentLanguage}
              isFavorite={favorites.includes(artwork.id)}
              onToggleFavorite={handleToggleFavorite}
              className={viewMode === 'list' ? 'flex-row' : ''}
            />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Aucune œuvre trouvée
            </h3>
            <p className="text-gray-600 mb-4">
              Essayez de modifier vos critères de recherche ou de filtrage.
            </p>
            <Button 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              variant="outline"
            >
              Réinitialiser les filtres
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

