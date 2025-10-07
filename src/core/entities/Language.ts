export type SupportedLanguage = 'fr' | 'en' | 'wo';

export interface LanguageConfig {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  flag: string;
  isRTL: boolean;
}

export const LANGUAGES: Record<SupportedLanguage, LanguageConfig> = {
  fr: {
    code: 'fr',
    name: 'Français',
    nativeName: 'Français',
    flag: '🇫🇷',
    isRTL: false,
  },
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇺🇸',
    isRTL: false,
  },
  wo: {
    code: 'wo',
    name: 'Wolof',
    nativeName: 'Wolof',
    flag: '🇸🇳',
    isRTL: false,
  },
};

export interface Translation {
  [key: string]: string | Translation;
}

