'use client';

import { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner, Html5QrcodeSupportedFormats } from 'html5-qrcode';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { QrCode, Camera, X } from 'lucide-react';

interface QRScannerProps {
  onScan: (data: string) => void;
  onError?: (error: string) => void;
  className?: string;
}

export function QRScanner({ onScan, onError, className }: QRScannerProps) {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    // Vérifier les permissions de la caméra
    checkCameraPermission();
    
    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear();
      }
    };
  }, []);

  const checkCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach(track => track.stop());
      setHasPermission(true);
    } catch (error) {
      setHasPermission(false);
    }
  };

  const startScanning = () => {
    if (scannerRef.current) {
      scannerRef.current.clear();
    }

    const config = {
      fps: 10,
      qrbox: { width: 250, height: 250 },
      formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
    };

    scannerRef.current = new Html5QrcodeScanner(
      'qr-reader',
      config,
      false
    );

    scannerRef.current.render(
      (decodedText) => {
        onScan(decodedText);
        stopScanning();
      },
      (error) => {
        // Ignorer les erreurs de scan continue
        if (error.includes('No QR code found')) {
          return;
        }
        onError?.(error);
      }
    );

    setIsScanning(true);
  };

  const stopScanning = () => {
    if (scannerRef.current) {
      scannerRef.current.clear();
      scannerRef.current = null;
    }
    setIsScanning(false);
  };

  if (hasPermission === false) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Accès caméra requis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            L'application a besoin d'accéder à votre caméra pour scanner les QR codes.
          </p>
          <Button onClick={checkCameraPermission}>
            Autoriser l'accès caméra
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <QrCode className="h-5 w-5" />
          Scanner QR Code
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!isScanning ? (
          <div className="text-center">
            <div className="mb-4 p-8 border-2 border-dashed border-muted-foreground/25 rounded-lg">
              <QrCode className="h-16 w-16 mx-auto text-muted-foreground/50 mb-2" />
              <p className="text-muted-foreground">
                Pointez votre caméra vers un QR code d'œuvre
              </p>
            </div>
            <Button onClick={startScanning} className="w-full">
              <Camera className="h-4 w-4 mr-2" />
              Commencer le scan
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div id="qr-reader" className="w-full" />
            <Button onClick={stopScanning} variant="outline" className="w-full">
              <X className="h-4 w-4 mr-2" />
              Arrêter le scan
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

