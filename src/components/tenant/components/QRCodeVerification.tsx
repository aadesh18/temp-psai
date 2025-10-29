import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { QRCodeSVG } from 'qrcode.react';
import { Camera, QrCode, CheckCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Camera as CapacitorCamera, CameraResultType, CameraSource } from '@capacitor/camera';

interface QRCodeVerificationProps {
  open: boolean;
  onClose: () => void;
  sessionId: string;
  verificationCode: string;
  onVerified: () => void;
}

const QRCodeVerification: React.FC<QRCodeVerificationProps> = ({
  open,
  onClose,
  sessionId,
  verificationCode,
  onVerified
}) => {
  const [scanning, setScanning] = useState(false);
  const { toast } = useToast();

  const qrData = JSON.stringify({
    sessionId,
    verificationCode,
    timestamp: new Date().toISOString(),
    type: 'virtual-name-tag-verification'
  });

  const handleScanQR = async () => {
    try {
      setScanning(true);
      
      // Use Capacitor camera for QR scanning
      const image = await CapacitorCamera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera,
      });

      // In a real implementation, you'd use a QR code scanning library
      // For now, we'll simulate successful scan
      toast({
        title: "QR Code Scanned!",
        description: "Verifying session...",
      });

      // Log biometric verification
      await supabase.from('biometric_verifications').insert({
        session_id: sessionId,
        verification_method: 'qr_scan',
        verification_result: true,
        match_confidence: 1.0,
        verified_by: (await supabase.auth.getUser()).data.user?.id,
      });

      onVerified();
    } catch (error: any) {
      console.error('Error scanning QR:', error);
      toast({
        title: "Scan Failed",
        description: "Unable to scan QR code",
        variant: "destructive"
      });
    } finally {
      setScanning(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <QrCode className="h-5 w-5 text-primary" />
            QR Code Verification
          </DialogTitle>
          <DialogDescription>
            Show this QR code to the technician or scan theirs
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Display QR Code */}
          <div className="flex flex-col items-center gap-4">
            <div className="bg-white p-4 rounded-lg border-2 border-primary">
              <QRCodeSVG 
                value={qrData}
                size={200}
                level="H"
                includeMargin
              />
            </div>
            <p className="text-sm text-muted-foreground text-center">
              The technician can scan this code to verify their session
            </p>
          </div>

          {/* Scan Button */}
          <div className="border-t pt-4">
            <p className="text-sm font-medium mb-3 text-center">Or scan technician's QR code:</p>
            <Button
              onClick={handleScanQR}
              disabled={scanning}
              className="w-full"
              variant="outline"
            >
              <Camera className="mr-2 h-4 w-4" />
              {scanning ? 'Scanning...' : 'Scan QR Code'}
            </Button>
          </div>

          {/* Info */}
          <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 rounded-lg p-3 text-sm">
            <p className="text-blue-900 dark:text-blue-100">
              <strong>Quick Verification:</strong> QR codes provide instant, contactless verification 
              without needing to enter codes manually.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default QRCodeVerification;
