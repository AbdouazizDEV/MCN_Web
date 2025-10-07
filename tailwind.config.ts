import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Palette MCN
        primary: {
          DEFAULT: '#D4AF37', // Or africain
          50: '#FDF9ED',
          100: '#F9F0CD',
          500: '#D4AF37',
          600: '#B8941F',
          700: '#947812',
        },
        secondary: {
          DEFAULT: '#8B4513', // Terre cuite
          500: '#8B4513',
          600: '#6B3410',
        },
        accent: {
          DEFAULT: '#E74C3C', // Rouge passion
          500: '#E74C3C',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        serif: ['var(--font-playfair)'],
      },
    },
  },
  plugins: [],
};

export default config;

