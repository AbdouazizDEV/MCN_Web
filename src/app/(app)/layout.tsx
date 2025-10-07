'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [currentLanguage, setCurrentLanguage] = useState<'fr' | 'en' | 'wo'>('fr');

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        currentLanguage={currentLanguage}
        onLanguageChange={setCurrentLanguage}
      />
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}

