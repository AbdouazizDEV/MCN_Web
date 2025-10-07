export interface Artwork {
  id: string;
  title: string;
  descriptions: {
    fr: string;
    en: string;
    wo: string;
  };
  imageUrl: string;
  audioUrls: {
    fr: string;
    en: string;
    wo: string;
  };
  videoUrl?: string;
  period: string;
  origin: string;
  culturalSignificance: {
    fr: string;
    en: string;
    wo: string;
  };
  materials: string[];
  dimensions: {
    height: number;
    width: number;
    depth?: number;
    unit: 'cm' | 'm';
  };
  category: 'sculpture' | 'painting' | 'textile' | 'artifact' | 'contemporary';
  tags: string[];
  qrCode: string; // Format: "MCN:ARTWORK:${id}"
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type Language = 'fr' | 'en' | 'wo';

