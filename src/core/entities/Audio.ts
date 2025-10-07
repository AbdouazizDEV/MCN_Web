export interface Audio {
  id: string;
  artworkId: string;
  language: 'fr' | 'en' | 'wo';
  title: string;
  url: string;
  duration: number; // en secondes
  transcript?: string;
  isDownloaded: boolean;
  createdAt: Date;
}

export interface AudioGuide {
  id: string;
  artworkId: string;
  language: 'fr' | 'en' | 'wo';
  sections: AudioSection[];
  totalDuration: number;
}

export interface AudioSection {
  id: string;
  title: string;
  audioUrl: string;
  duration: number;
  transcript: string;
  startTime: number; // position dans l'audio global
}

