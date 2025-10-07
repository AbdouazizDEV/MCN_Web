'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { QRScanner } from '@/components/qr/QRScanner';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QrCode, ArrowLeft, Camera } from 'lucide-react';
import Link from 'next/link';

export default function ScanPage() {
  const router = useRouter();
  const [scanResult, setScanResult] = useState<string | null>(null);

  const handleQRScan = (data: string) => {
    console.log('QR Code scanné:', data);
    setScanResult(data);
    
    // Rediriger automatiquement si c'est un QR code d'œuvre
    if (data.startsWith('MCN:ARTWORK:')) {
      const artworkId = data.split(':')[2];
      router.push(`/artwork/${artworkId}`);
    }
  };

  const handleQRError = (error: string) => {
    console.error('Erreur de scan:', error);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour à l'accueil
          </Button>
        </Link>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Scanner QR Code
        </h1>
        <p className="text-gray-600">
          Pointez votre caméra vers un QR code d'œuvre pour accéder à ses informations détaillées.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Scanner */}
        <div>
          <QRScanner
            onScan={handleQRScan}
            onError={handleQRError}
          />
        </div>

        {/* Instructions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Comment utiliser
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-semibold">Autorisez l'accès caméra</h4>
                  <p className="text-sm text-muted-foreground">
                    L'application a besoin d'accéder à votre caméra pour scanner les QR codes.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-semibold">Pointez vers le QR code</h4>
                  <p className="text-sm text-muted-foreground">
                    Positionnez le QR code dans le cadre de scan affiché à l'écran.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-semibold">Découvrez l'œuvre</h4>
                  <p className="text-sm text-muted-foreground">
                    Vous serez automatiquement redirigé vers la page de l'œuvre.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Format des QR codes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Les QR codes du musée suivent le format suivant :
              </p>
              <div className="bg-gray-100 p-3 rounded-md font-mono text-sm">
                MCN:ARTWORK:[ID]
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Exemple : MCN:ARTWORK:123
              </p>
            </CardContent>
          </Card>

          {scanResult && (
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="text-green-800">QR Code scanné !</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-green-700 font-mono text-sm mb-3">
                  {scanResult}
                </p>
                {scanResult.startsWith('MCN:ARTWORK:') ? (
                  <p className="text-green-700">
                    Redirection vers l'œuvre en cours...
                  </p>
                ) : (
                  <p className="text-yellow-700">
                    Format de QR code non reconnu. Assurez-vous qu'il s'agit d'un QR code d'œuvre du musée.
                  </p>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

