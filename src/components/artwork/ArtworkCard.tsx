import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Volume2, Eye } from 'lucide-react';
import { Artwork } from '@/core/entities/Artwork';
import { cn } from '@/lib/utils';

interface ArtworkCardProps {
  artwork: Artwork;
  language: 'fr' | 'en' | 'wo';
  isFavorite?: boolean;
  onToggleFavorite?: (artworkId: string) => void;
  className?: string;
}

export function ArtworkCard({
  artwork,
  language,
  isFavorite = false,
  onToggleFavorite,
  className,
}: ArtworkCardProps) {
  const description = artwork.descriptions[language] || artwork.descriptions.fr;

  return (
    <Card className={cn('group overflow-hidden transition-all duration-300 hover:shadow-lg', className)}>
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={artwork.imageUrl}
          alt={artwork.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Actions overlay */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {onToggleFavorite && (
            <Button
              size="icon"
              variant="secondary"
              onClick={() => onToggleFavorite(artwork.id)}
              className="h-8 w-8"
            >
              <Heart 
                className={cn(
                  'h-4 w-4 transition-colors',
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-white'
                )} 
              />
            </Button>
          )}
        </div>

        {/* Audio indicator */}
        {artwork.audioUrls[language] && (
          <div className="absolute bottom-3 left-3">
            <Button size="icon" variant="secondary" className="h-8 w-8">
              <Volume2 className="h-4 w-4 text-white" />
            </Button>
          </div>
        )}
      </div>

      <CardHeader className="pb-2">
        <CardTitle className="text-lg line-clamp-2">{artwork.title}</CardTitle>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-sm text-gray-600 line-clamp-3 mb-3">
          {description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">
            {artwork.period} • {artwork.origin}
          </span>
          
          <Link href={`/artwork/${artwork.id}`}>
            <Button variant="outline" size="sm" className="h-8">
              <Eye className="h-3 w-3 mr-1" />
              Voir
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

