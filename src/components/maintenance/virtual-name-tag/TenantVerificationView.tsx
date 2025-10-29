import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Shield, Phone, AlertTriangle, CheckCircle, MapPin, Bell, Fingerprint } from 'lucide-react';

interface TenantVerificationViewProps {
  technician: {
    name: string;
    company: string;
    photo: string;
    specialty: string;
    workOrderId: string;
    verificationCode: string;
  };
  proximity: 'far' | 'near' | 'verified';
  isMobile: boolean;
  isFullscreen: boolean;
  onVerify: (code: string) => void;
  onContactTech: () => void;
  onEmergencyContact: () => void;
}

export const TenantVerificationView: React.FC<TenantVerificationViewProps> = ({
  technician,
  proximity,
  isMobile,
  isFullscreen,
  onVerify,
  onContactTech,
  onEmergencyContact
}) => {
  const [showVerification, setShowVerification] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [step, setStep] = useState(1);

  const getProximityStatus = () => {
    switch (proximity) {
      case 'far': return { 
        color: 'bg-gray-500', 
        text: isMobile ? 'Waiting...' : 'Not in range', 
        icon: MapPin 
      };
      case 'near': return { 
        color: 'bg-yellow-500', 
        text: isMobile ? 'Ready to verify' : 'Nearby - Ready to verify', 
        icon: Bell 
      };
      case 'verified': return { 
        color: 'bg-green-500', 
        text: 'Verified & Secure', 
        icon: CheckCircle 
      };
    }
  };

  const status = getProximityStatus();
  const StatusIcon = status.icon;

  const handleInitiateHandshake = () => {
    setShowVerification(true);
    setStep(2);
    if (isMobile && 'vibrate' in navigator) {
      navigator.vibrate([100, 50, 100]);
    }
  };

  const handleVerify = () => {
    onVerify(verificationCode);
    setStep(3);
    if (isMobile && 'vibrate' in navigator) {
      navigator.vibrate([200, 100, 200, 100, 200]);
    }
  };

  const StepIndicator = () => (
    <div className="flex justify-center mb-4">
      <div className="flex items-center space-x-2">
        {[1, 2, 3].map((stepNum) => (
          <div key={stepNum} className="flex items-center">
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
              ${step >= stepNum ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'}
            `}>
              {stepNum}
            </div>
            {stepNum < 3 && (
              <div className={`w-8 h-1 ${step > stepNum ? 'bg-blue-600' : 'bg-gray-300'}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className={`${isMobile ? 'w-full min-h-screen' : 'w-full max-w-md mx-auto'}`}>
      <Card className={`${isMobile ? (isFullscreen ? 'h-full border-0 shadow-none rounded-none' : 'border-0 shadow-none') : ''}`}>
        <CardHeader className={`text-center ${isMobile ? 'pb-2' : ''}`}>
          {!isMobile && (
            <CardTitle className="flex items-center justify-center gap-2">
              <Shield className="h-6 w-6 text-green-600" />
              Technician Verification
            </CardTitle>
          )}
        </CardHeader>
        
        <CardContent className={`space-y-6 ${isMobile ? 'px-4 pb-8' : ''}`}>
          {isMobile && <StepIndicator />}
          
          {/* Technician Info */}
          <div className={`border rounded-lg p-4 bg-white ${isMobile ? 'p-6' : ''}`}>
            <div className="flex items-center gap-4">
              <Avatar className={`${isMobile ? 'w-20 h-20' : 'w-16 h-16'}`}>
                <AvatarImage src={technician.photo} />
                <AvatarFallback>{technician.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h4 className={`${isMobile ? 'text-xl' : 'text-lg'} font-semibold text-black`}>
                  {technician.name}
                </h4>
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                  <img 
                    src="/lovable-uploads/c75fedd8-37a5-421a-ab21-06e742cab42d.png" 
                    alt="Company Logo" 
                    className={`${isMobile ? 'w-8 h-8' : 'w-6 h-6'}`}
                  />
                  <span className={`font-medium text-black ${isMobile ? 'text-base' : ''}`}>
                    {technician.company}
                  </span>
                </div>
                <Badge variant="outline" className={`text-xs text-black border-black ${isMobile ? 'text-sm' : ''}`}>
                  {technician.specialty}
                </Badge>
                <p className={`text-sm text-gray-600 mt-1 ${isMobile ? 'text-base' : ''}`}>
                  Work Order: {technician.workOrderId}
                </p>
              </div>
            </div>
            
            <div className={`mt-4 ${isMobile ? 'grid grid-cols-2 gap-3' : ''}`}>
              <Button 
                variant="outline" 
                className={`${isMobile ? 'h-12' : 'w-full'}`}
                onClick={onContactTech}
              >
                <Phone className="h-4 w-4 mr-2" />
                {isMobile ? 'Call' : 'Contact Tech'}
              </Button>
              {isMobile && (
                <Button 
                  variant="outline" 
                  className="h-12 text-red-600 border-red-200"
                  onClick={onEmergencyContact}
                >
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Emergency
                </Button>
              )}
            </div>
          </div>

          {/* Status */}
          <div className="text-center">
            <div className={`${status.color} rounded-full flex items-center justify-center mx-auto mb-4 ${isMobile ? 'w-24 h-24' : 'w-16 h-16'}`}>
              <StatusIcon className={`${isMobile ? 'h-12 w-12' : 'h-8 w-8'} text-white`} />
            </div>
            <h3 className={`${isMobile ? 'text-xl' : 'text-lg'} font-semibold`}>{status.text}</h3>
            {proximity === 'near' && (
              <p className={`${isMobile ? 'text-base' : 'text-sm'} text-muted-foreground mt-2`}>
                {isMobile ? 'Your technician is nearby!' : 'Your technician is nearby and ready for verification'}
              </p>
            )}
          </div>

          {/* Verification */}
          {proximity === 'near' && !showVerification && (
            <Button 
              className={`w-full ${isMobile ? 'h-16 text-lg' : ''}`} 
              onClick={handleInitiateHandshake}
            >
              <Fingerprint className={`${isMobile ? 'h-6 w-6' : 'h-5 w-5'} mr-2`} />
              Start Verification
            </Button>
          )}

          {showVerification && proximity !== 'verified' && (
            <div className="space-y-4">
              <Input
                placeholder="Enter verification code"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                className={`${isMobile ? 'h-14 text-lg text-center' : 'text-center'}`}
              />
              <Button 
                className={`w-full ${isMobile ? 'h-14 text-base' : ''}`}
                onClick={handleVerify}
                disabled={!verificationCode}
              >
                Verify Identity
              </Button>
            </div>
          )}

          {proximity === 'verified' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
              <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-2" />
              <h3 className="font-semibold text-green-900">Verification Complete!</h3>
              <p className="text-sm text-green-700 mt-1">
                {technician.name} has been securely verified
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
