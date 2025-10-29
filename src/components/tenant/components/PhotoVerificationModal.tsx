import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, Shield, AlertTriangle } from 'lucide-react';

interface PhotoVerificationModalProps {
  open: boolean;
  onClose: () => void;
  technicianName: string;
  technicianPhoto?: string;
  verificationCode: string;
  onConfirm: () => void;
  onReject: () => void;
}

const PhotoVerificationModal: React.FC<PhotoVerificationModalProps> = ({
  open,
  onClose,
  technicianName,
  technicianPhoto,
  verificationCode,
  onConfirm,
  onReject
}) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Verify Technician Identity
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Large Photo Display */}
          <div className="flex flex-col items-center gap-4">
            <Avatar className="h-40 w-40 border-4 border-primary">
              <AvatarImage src={technicianPhoto} alt={technicianName} />
              <AvatarFallback className="text-4xl">
                {technicianName.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            
            <div className="text-center">
              <h3 className="text-xl font-bold">{technicianName}</h3>
              <p className="text-sm text-muted-foreground">Certified Technician</p>
            </div>
          </div>

          {/* Verification Code */}
          <div className="bg-primary/10 border-2 border-primary rounded-lg p-4 text-center">
            <p className="text-sm font-medium mb-2">Verification Code</p>
            <p className="text-3xl font-bold tracking-wider text-primary font-mono">
              {verificationCode}
            </p>
          </div>

          {/* Security Warning */}
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 flex gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-amber-900 dark:text-amber-100">Security Check</p>
              <p className="text-amber-700 dark:text-amber-200">
                Compare this photo with the person at your door. Verify the code matches before allowing entry.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="destructive"
              onClick={onReject}
              className="w-full"
            >
              <XCircle className="mr-2 h-4 w-4" />
              Reject
            </Button>
            <Button
              onClick={onConfirm}
              className="w-full"
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Verify & Allow
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PhotoVerificationModal;
