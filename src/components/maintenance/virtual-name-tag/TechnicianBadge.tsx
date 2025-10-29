import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Shield, Bell, Phone, QrCode, CheckCircle, MapPin } from 'lucide-react';

interface TechnicianBadgeProps {
  technician: {
    id: string;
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
  onRequestNotification: () => void;
  onContactTenant: () => void;
}

export const TechnicianBadge: React.FC<TechnicianBadgeProps> = ({
  technician,
  proximity,
  isMobile,
  isFullscreen,
  onRequestNotification,
  onContactTenant
}) => {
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

  return (
    <div className={`${isMobile ? 'w-full min-h-screen' : 'w-full max-w-md mx-auto'}`}>
      <Card className={`${isMobile ? (isFullscreen ? 'h-full border-0 shadow-none rounded-none bg-transparent' : 'border-0 shadow-none') : ''}`}>
        <CardHeader className={`text-center ${isMobile ? 'pb-4' : ''}`}>
          {!isMobile && (
            <CardTitle className="flex items-center justify-center gap-2">
              <Shield className="h-6 w-6 text-blue-600" />
              Virtual Name Tag
            </CardTitle>
          )}
        </CardHeader>
        
        <CardContent className={`space-y-6 ${isMobile ? 'px-4' : ''} ${isFullscreen ? 'text-white' : ''}`}>
          {/* Technician Profile */}
          <div className="text-center space-y-4">
            <Avatar className={`${isMobile ? (isFullscreen ? 'w-48 h-48' : 'w-32 h-32') : 'w-24 h-24'} mx-auto`}>
              <AvatarImage src={technician.photo} />
              <AvatarFallback>{technician.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            
            <div>
              <h3 className={`${isMobile ? (isFullscreen ? 'text-4xl' : 'text-2xl') : 'text-xl'} font-bold ${isFullscreen ? 'text-white' : ''}`}>
                {technician.name}
              </h3>
              <div className={`flex items-center justify-center gap-2 ${isFullscreen ? 'text-white/80' : 'text-muted-foreground'}`}>
                <img 
                  src="/lovable-uploads/c75fedd8-37a5-421a-ab21-06e742cab42d.png" 
                  alt="NEST DC" 
                  className={`${isMobile ? (isFullscreen ? 'w-16 h-16' : 'w-10 h-10') : 'w-8 h-8'}`}
                />
                <p className={`${isMobile ? (isFullscreen ? 'text-2xl' : 'text-lg') : ''} ${isFullscreen ? 'text-white' : ''}`}>{technician.company}</p>
              </div>
              <Badge variant="outline" className={`mt-1 ${isMobile ? (isFullscreen ? 'text-lg px-4 py-2' : 'text-sm') : ''} ${isFullscreen ? 'border-white/30 text-white' : ''}`}>
                {technician.specialty}
              </Badge>
            </div>
          </div>

          {/* Status */}
          <div className="text-center">
            <Badge className={`${status.color} text-white mb-2 ${isMobile ? (isFullscreen ? 'text-xl px-6 py-3' : 'text-base px-4 py-2') : ''}`}>
              <StatusIcon className={`${isMobile ? (isFullscreen ? 'h-8 w-8' : 'h-5 w-5') : 'h-4 w-4'} mr-1`} />
              {status.text}
            </Badge>
            <p className={`${isMobile ? (isFullscreen ? 'text-xl' : 'text-base') : 'text-sm'} ${isFullscreen ? 'text-white/80' : 'text-muted-foreground'}`}>
              Work Order: {technician.workOrderId}
            </p>
          </div>

          {/* QR Code */}
          <div className={`text-center p-6 rounded-lg ${isMobile ? (isFullscreen ? 'p-12 bg-white/20 backdrop-blur-sm' : 'p-8 bg-gray-50') : 'bg-gray-50'}`}>
            <QrCode className={`${isMobile ? (isFullscreen ? 'h-40 w-40' : 'h-24 w-24') : 'h-16 w-16'} mx-auto mb-2 ${isFullscreen ? 'text-white' : 'text-gray-600'}`} />
            <p className={`${isMobile ? (isFullscreen ? 'text-2xl' : 'text-base') : 'text-sm'} ${isFullscreen ? 'text-white' : ''}`}>
              Verification Code: <strong className={`${isMobile ? (isFullscreen ? 'text-3xl' : 'text-xl') : ''} ${isFullscreen ? 'text-white' : ''}`}>{technician.verificationCode}</strong>
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <Button 
              className={`w-full ${isMobile ? 'h-14 text-base' : ''}`}
              onClick={onRequestNotification}
              disabled={proximity === 'verified'}
            >
              <Bell className={`${isMobile ? 'h-5 w-5' : 'h-4 w-4'} mr-2`} />
              Enable Proximity Alerts
            </Button>
            <Button 
              variant="outline" 
              className={`w-full ${isMobile ? 'h-14 text-base' : ''} bg-background hover:bg-accent text-foreground`}
              onClick={onContactTenant}
            >
              <Phone className={`${isMobile ? 'h-5 w-5' : 'h-4 w-4'} mr-2`} />
              Contact Tenant
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
