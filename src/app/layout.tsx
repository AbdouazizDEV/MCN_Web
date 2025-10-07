import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MCN Xperience - Musée des Civilisations Noires',
  description: 'Découvrez le Musée des Civilisations Noires avec une expérience numérique immersive',
  keywords: ['musée', 'civilisations noires', 'art', 'culture', 'sénégal'],
  authors: [{ name: 'MCN Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#D4AF37',
  manifest: '/manifest.json',
  icons: {
    icon: '/icons/icon-192x192.png',
    apple: '/icons/icon-192x192.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#D4AF37" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="MCN Xperience" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}