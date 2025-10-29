import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import PhotoVerificationModal from '../PhotoVerificationModal';
import SessionTimeoutWarning from '../SessionTimeoutWarning';
import { 
  Shield, 
  MapPin, 
  Phone, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Navigation,
  Bell
} from 'lucide-react';
import { SecuritySession } from './types';

interface SecurityBadgeContentProps {
  session: SecuritySession;
  verifyingCode: boolean;
  onVerifyAndAllow: () => void;
  onRejectVerification: () => void;
  onEmergencyAlert: () => void;
}

const getStatusConfig = (status: string) => {
  switch (status) {
    case 'verified':
      return { color: 'bg-green-500', text: '✅ Verified & Secure', icon: CheckCircle };
    case 'nearby':
      return { color: 'bg-yellow-500', text: '📍 At Your Door', icon: MapPin };
    case 'approaching':
      return { color: 'bg-blue-500', text: '🚗 Approaching', icon: Navigation };
    case 'far':
    default:
      return { color: 'bg-gray-500', text: 'En Route', icon: Clock };
  }
};

const SecurityBadgeContent: React.FC<SecurityBadgeContentProps> = ({
  session,
  verifyingCode,
  onVerifyAndAllow,
  onRejectVerification,
  onEmergencyAlert
}) => {
  const [showPhotoVerification, setShowPhotoVerification] = useState(false);
  const statusConfig = getStatusConfig(session.status);
  const StatusIcon = statusConfig.icon;

  return (
    <>
      <PhotoVerificationModal
        open={showPhotoVerification}
        onClose={() => setShowPhotoVerification(false)}
        technicianName={session.technician_name}
        technicianPhoto={session.technician_photo_url || '/lovable-uploads/d1d4c228-d897-465e-a3e6-3f342cfbc957.png'}
        verificationCode={session.verification_code}
        onConfirm={onVerifyAndAllow}
        onReject={() => {
          onRejectVerification();
          setShowPhotoVerification(false);
        }}
      />

      <div className="px-4 mb-6">
        <Card className="border-2 border-blue-500 shadow-lg bg-gradient-to-br from-blue-50 to-white">
          <CardContent className="p-6 space-y-4">
            <SessionTimeoutWarning 
              sessionCreatedAt={session.created_at || new Date().toISOString()}
              sessionDurationHours={4}
            />

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="h-6 w-6 text-blue-600" />
                <h3 className="text-lg font-bold text-blue-900">Security Verification</h3>
              </div>
              <div className={`${statusConfig.color} px-3 py-1 rounded-full`}>
                <StatusIcon className="h-4 w-4 text-white inline mr-1" />
                <span className="text-white text-xs font-semibold">{statusConfig.text}</span>
              </div>
            </div>

            <div 
              className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => setShowPhotoVerification(true)}
            >
              <Avatar className="h-16 w-16 border-2 border-blue-500">
                <AvatarImage src={session.technician_photo_url || '/lovable-uploads/d1d4c228-d897-465e-a3e6-3f342cfbc957.png'} />
                <AvatarFallback className="bg-blue-100 text-blue-600">
                  {session.technician_name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h4 className="font-bold text-lg text-gray-900">{session.technician_name}</h4>
                <p className="text-sm text-gray-600">{session.technician_company}</p>
                <Badge variant="outline" className="mt-1 text-xs">
                  Work Order: {session.work_order_number}
                </Badge>
                <p className="text-xs text-blue-600 mt-1">👆 Tap to view full photo</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-400 rounded-lg p-6 text-center">
              <p className="text-sm text-gray-700 mb-2">🔐 Verification Code</p>
              <div className="text-4xl font-black text-green-600 tracking-widest mb-2">
                {session.verification_code}
              </div>
              <p className="text-xs text-gray-600">
                Ask the technician to show you this code
              </p>
            </div>

            <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-3">
              <p className="text-sm text-yellow-800 flex items-start gap-2">
                <Bell className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>
                  <strong>Before opening your door:</strong> Ask the person to show you their verification code. 
                  It must match the code above.
                </span>
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <Button
                onClick={onVerifyAndAllow}
                disabled={verifyingCode || session.status === 'far'}
                className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-semibold"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                {verifyingCode ? 'Verifying...' : '✓ Verify & Allow Entry'}
              </Button>
              
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  className="h-10 bg-background hover:bg-accent"
                  onClick={() => window.location.href = `tel:${session.technician_id}`}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call Tech
                </Button>
                <Button
                  variant="destructive"
                  className="h-10"
                  onClick={onEmergencyAlert}
                >
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Emergency
                </Button>
              </div>
            </div>

            {session.status !== 'far' && (
              <div className="flex items-center gap-2 text-xs text-green-700 bg-green-50 rounded p-2">
                <CheckCircle className="h-4 w-4" />
                <span>✅ Verified by PropertyShield</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default SecurityBadgeContent;
