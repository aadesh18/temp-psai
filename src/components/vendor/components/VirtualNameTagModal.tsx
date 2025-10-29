import React from 'react';
import { Button } from '@/components/ui/button';
import { X, MapPin } from 'lucide-react';
import VirtualNameTag from '@/components/maintenance/VirtualNameTag';
import { useNameTagSession } from '@/hooks/useNameTagSession';
import { toast } from 'sonner';

interface VirtualNameTagModalProps {
  isVisible: boolean;
  onClose: () => void;
  user: any;
  activeJob: any;
  jobLocation?: { lat: number; lng: number };
  currentViewMode?: string;
  onEndSession?: () => void;
}

const VirtualNameTagModal: React.FC<VirtualNameTagModalProps> = ({ 
  isVisible, 
  onClose, 
  user, 
  activeJob,
  jobLocation,
  currentViewMode,
  onEndSession
}) => {
  const {
    isGeofencing,
    currentLocation,
    ending,
    generateVerificationCode,
    endSession,
    cleanup
  } = useNameTagSession({
    isVisible,
    userId: user?.id,
    activeJobId: activeJob?.id,
    technicianName: user?.name,
    workOrderNumber: activeJob?.workOrderNumber || activeJob?.trackingNumber
  });

  const handleClose = () => {
    console.log('VirtualNameTag Modal closing from viewMode:', currentViewMode);
    cleanup();
    onClose();
  };

  const handleEndSession = async () => {
    console.log('Ending security session from viewMode:', currentViewMode);
    await endSession();
    onClose();
    onEndSession?.();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-gradient-to-br from-red-600 via-black to-red-900">
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_50%)]"></div>
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-black/20 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-white font-semibold">Security Badge Active</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
            className="text-white hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Geofencing Status */}
        {isGeofencing && (
          <div className="mx-4 mb-4 p-3 bg-green-600/20 border border-green-500/30 rounded-lg backdrop-blur-sm">
            <div className="flex items-center gap-2 text-green-400">
              <MapPin className="h-4 w-4" />
              <span className="text-sm font-medium">
                Geofencing Active - Tenant notifications enabled
              </span>
            </div>
          </div>
        )}

        {/* Virtual Name Tag - Fullscreen */}
        <div className="flex-1 overflow-y-auto">
          <VirtualNameTag 
            mode="technician" 
            technician={{
              id: user?.id || '',
              name: user?.name || 'Field Technician',
              company: 'PropertyShield Vendor',
              photo: '/lovable-uploads/d1d4c228-d897-465e-a3e6-3f342cfbc957.png',
              rating: 4.8,
              specialty: 'Field Technician',
              workOrderId: activeJob?.trackingNumber || activeJob?.workOrderNumber || '#N/A',
              verificationCode: generateVerificationCode(),
              location: currentLocation || jobLocation || { lat: 40.7128, lng: -74.0060 }
            }}
          />
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-black/20 backdrop-blur-sm border-t border-white/10">
          <div className="space-y-3">
            <Button
              onClick={() => toast.success('Tenant notified of your arrival')}
              className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-semibold"
            >
              Notify Tenant of Arrival
            </Button>
            <Button
              onClick={handleEndSession}
              variant="outline"
              disabled={ending}
              className="w-full h-12 bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              {ending ? 'Ending...' : 'End Security Session'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualNameTagModal;
