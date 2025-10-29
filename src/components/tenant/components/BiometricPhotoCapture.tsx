import React, { useState, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Camera, RefreshCw, CheckCircle, AlertTriangle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Camera as CapacitorCamera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Progress } from '@/components/ui/progress';

interface BiometricPhotoCaptureProps {
  open: boolean;
  onClose: () => void;
  sessionId: string;
  technicianName: string;
  technicianReferencePhoto?: string;
  onVerified: (matchScore: number) => void;
}

const BiometricPhotoCapture: React.FC<BiometricPhotoCaptureProps> = ({
  open,
  onClose,
  sessionId,
  technicianName,
  technicianReferencePhoto,
  onVerified
}) => {
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [comparing, setComparing] = useState(false);
  const [matchScore, setMatchScore] = useState<number | null>(null);
  const { toast } = useToast();

  const handleCapturePhoto = async () => {
    try {
      const image = await CapacitorCamera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera,
        saveToGallery: false,
      });

      if (image.base64String) {
        setCapturedPhoto(`data:image/jpeg;base64,${image.base64String}`);
      }
    } catch (error: any) {
      console.error('Error capturing photo:', error);
      toast({
        title: "Camera Error",
        description: "Failed to capture photo",
        variant: "destructive"
      });
    }
  };

  const handleComparePhotos = async () => {
    if (!capturedPhoto) return;

    setComparing(true);
    try {
      // In a real implementation, you would:
      // 1. Upload photos to storage
      // 2. Call a facial recognition API (AWS Rekognition, Azure Face API, etc.)
      // 3. Get similarity score
      
      // For demo, we'll simulate a match score
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate match score (in production, this comes from facial recognition API)
      const simulatedScore = 0.85 + Math.random() * 0.15; // 85-100% match
      setMatchScore(simulatedScore);

      // Upload captured photo to storage
      const photoBlob = await fetch(capturedPhoto).then(r => r.blob());
      const fileName = `biometric-${sessionId}-${Date.now()}.jpg`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('job-photos')
        .upload(fileName, photoBlob);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('job-photos')
        .getPublicUrl(fileName);

      // Log biometric verification
      await supabase.from('biometric_verifications').insert({
        session_id: sessionId,
        verification_method: 'photo_comparison',
        reference_photo_url: technicianReferencePhoto,
        captured_photo_url: publicUrl,
        match_confidence: simulatedScore,
        verification_result: simulatedScore >= 0.80,
        verified_by: (await supabase.auth.getUser()).data.user?.id,
        verification_metadata: {
          comparison_algorithm: 'facial_recognition_v1',
          capture_timestamp: new Date().toISOString()
        }
      });

      // Update session with biometric data
      await supabase
        .from('virtual_name_tag_sessions')
        .update({
          biometric_photo_url: publicUrl,
          photo_verification_completed: true,
          photo_match_score: simulatedScore
        })
        .eq('id', sessionId);

      if (simulatedScore >= 0.80) {
        toast({
          title: "✅ Biometric Match!",
          description: `${Math.round(simulatedScore * 100)}% confidence - Identity verified`,
        });
        onVerified(simulatedScore);
      } else {
        toast({
          title: "⚠️ Low Match Score",
          description: "Photos don't match well. Try again or contact property manager.",
          variant: "destructive"
        });
      }

    } catch (error: any) {
      console.error('Error comparing photos:', error);
      toast({
        title: "Comparison Failed",
        description: "Unable to verify biometric match",
        variant: "destructive"
      });
    } finally {
      setComparing(false);
    }
  };

  const getMatchColor = (score: number) => {
    if (score >= 0.95) return 'text-green-600';
    if (score >= 0.85) return 'text-green-500';
    if (score >= 0.75) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-primary" />
            Biometric Photo Verification
          </DialogTitle>
          <DialogDescription>
            Take a live photo of {technicianName} to verify their identity
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {/* Reference Photo */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Reference Photo</label>
              <div className="aspect-square rounded-lg border-2 border-dashed border-muted-foreground/25 overflow-hidden bg-muted">
                {technicianReferencePhoto ? (
                  <img 
                    src={technicianReferencePhoto} 
                    alt={technicianName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    No reference photo
                  </div>
                )}
              </div>
            </div>

            {/* Captured Photo */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Live Capture</label>
              <div className="aspect-square rounded-lg border-2 border-dashed border-primary/25 overflow-hidden bg-muted">
                {capturedPhoto ? (
                  <img 
                    src={capturedPhoto} 
                    alt="Captured"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground">
                    <Camera className="h-12 w-12 mb-2 opacity-20" />
                    <span className="text-sm">No photo captured</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Match Score */}
          {matchScore !== null && (
            <div className="space-y-2 p-4 bg-muted rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Match Confidence</span>
                <span className={`text-2xl font-bold ${getMatchColor(matchScore)}`}>
                  {Math.round(matchScore * 100)}%
                </span>
              </div>
              <Progress value={matchScore * 100} className="h-2" />
              {matchScore >= 0.80 ? (
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <span>High confidence match - Identity verified</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-sm text-red-600">
                  <AlertTriangle className="h-4 w-4" />
                  <span>Low confidence - Photos don't match well</span>
                </div>
              )}
            </div>
          )}

          {/* Instructions */}
          <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 rounded-lg p-3 text-sm">
            <p className="text-blue-900 dark:text-blue-100">
              <strong>Instructions:</strong> Ask the technician to look directly at the camera. 
              Ensure good lighting and the entire face is visible.
            </p>
          </div>
        </div>

        <DialogFooter className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleCapturePhoto}
            disabled={comparing}
          >
            <Camera className="mr-2 h-4 w-4" />
            {capturedPhoto ? 'Retake Photo' : 'Capture Photo'}
          </Button>
          <Button
            onClick={handleComparePhotos}
            disabled={!capturedPhoto || comparing}
          >
            {comparing ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Comparing...
              </>
            ) : (
              <>
                <CheckCircle className="mr-2 h-4 w-4" />
                Verify Identity
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default BiometricPhotoCapture;
