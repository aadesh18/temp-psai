import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Expand, ChevronLeft } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { useNameTagGeolocation } from '@/hooks/useNameTagGeolocation';
import { TechnicianBadge } from './virtual-name-tag/TechnicianBadge';
import { TenantVerificationView } from './virtual-name-tag/TenantVerificationView';

interface Technician {
  id: string;
  name: string;
  company: string;
  photo: string;
  rating: number;
  specialty: string;
  workOrderId: string;
  verificationCode: string;
  tenantPhone?: string;
  location: {
    lat: number;
    lng: number;
  };
}

interface VirtualNameTagProps {
  mode: 'technician' | 'tenant';
  technician?: Technician;
  workOrderId?: string;
}

const VirtualNameTag = ({ mode, technician, workOrderId }: VirtualNameTagProps) => {
  const isMobile = useIsMobile();
  const [isFullscreen, setIsFullscreen] = useState(false);

  const mockTechnician: Technician = {
    id: 'tech-001',
    name: 'James Braxton',
    company: 'NEST DC',
    photo: '/lovable-uploads/d1d4c228-d897-465e-a3e6-3f342cfbc957.png',
    rating: 4.8,
    specialty: 'Maintenance Manager',
    workOrderId: '#1523',
    verificationCode: 'JB2024',
    tenantPhone: '+1-555-0187',
    location: { lat: 40.7128, lng: -74.0060 }
  };

  const currentTech = technician || mockTechnician;

  const { proximity, setProximity, requestNotificationPermission, showProximityNotification } = useNameTagGeolocation({
    isMobile,
    targetLocation: currentTech.location,
    onNotify: () => {
      showProximityNotification(currentTech.name, currentTech.company);
      if (isMobile && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(`${currentTech.name} is nearby and ready for verification`);
        speechSynthesis.speak(utterance);
      }
    }
  });

  const handleContactTech = () => {
    window.open(`tel:+1-555-TECH-001`, '_self');
  };

  const handleContactTenant = () => {
    const tenantPhone = currentTech.tenantPhone || '+1-555-0187';
    window.open(`tel:${tenantPhone}`, '_self');
  };

  const handleEmergencyContact = () => {
    window.open(`tel:911`, '_self');
  };

  const handleVerify = (code: string) => {
    if (code === currentTech.verificationCode) {
      setProximity('verified');
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (isMobile && 'vibrate' in navigator) {
      navigator.vibrate(100);
    }
  };

  const MobileHeader = () => (
    <div className={`
      flex items-center justify-between p-4 border-b
      ${isFullscreen ? (mode === 'technician' ? 'bg-black/20 backdrop-blur-sm border-white/10' : 'bg-white') : 'bg-transparent'}
    `}>
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleFullscreen}
          className="p-2 hover:bg-white/10 transition-colors"
        >
          {isFullscreen ? <ChevronLeft className={`h-5 w-5 ${mode === 'technician' ? 'text-white' : 'text-gray-600'}`} /> : <Expand className={`h-5 w-5 ${mode === 'technician' ? 'text-white' : 'text-gray-600'}`} />}
        </Button>
        <span className={`font-bold text-lg ${isFullscreen && mode === 'technician' ? 'text-white' : ''}`}>
          {mode === 'technician' ? 'Virtual Name Tag' : 'Security Verification'}
        </span>
      </div>
    </div>
  );

  return (
    <div className={`${isFullscreen && isMobile ? 'fixed inset-0 z-50' : ''} ${mode === 'technician' && isFullscreen ? 'bg-gradient-to-br from-red-600 via-black to-red-900' : ''}`}>
      {isMobile && <MobileHeader />}
      
      {mode === 'technician' ? (
        <TechnicianBadge
          technician={currentTech}
          proximity={proximity}
          isMobile={isMobile}
          isFullscreen={isFullscreen}
          onRequestNotification={requestNotificationPermission}
          onContactTenant={handleContactTenant}
        />
      ) : (
        <TenantVerificationView
          technician={currentTech}
          proximity={proximity}
          isMobile={isMobile}
          isFullscreen={isFullscreen}
          onVerify={handleVerify}
          onContactTech={handleContactTech}
          onEmergencyContact={handleEmergencyContact}
        />
      )}
    </div>
  );
};

export default VirtualNameTag;
