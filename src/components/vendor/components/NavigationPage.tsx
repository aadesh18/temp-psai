import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowLeft, 
  MapPin, 
  Clock,
  Navigation,
  Route,
  Phone,
  CheckCircle,
  Timer,
  Car,
  Target
} from 'lucide-react';
import { jobTrackingService } from '@/services/jobTrackingService';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

interface NavigationPageProps {
  job: any;
  onBack: () => void;
  onArrived: () => void;
}

const NavigationPage: React.FC<NavigationPageProps> = ({
  job,
  onBack,
  onArrived
}) => {
  const { user } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [eta, setEta] = useState('Calculating...');
  const [distance, setDistance] = useState('');
  const [travelTime, setTravelTime] = useState('0 min');
  const [isTracking, setIsTracking] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Subscribe to real-time tracking updates
    const channel = jobTrackingService.subscribeToJobTracking(job.id, (payload) => {
      if (payload.new) {
        const tracking = payload.new;
        if (tracking.distance_to_property) {
          const distKm = tracking.distance_to_property;
          setDistance(distKm < 1 ? `${Math.round(distKm * 1000)}m` : `${distKm.toFixed(1)}km`);
        }
        if (tracking.estimated_arrival_time) {
          const etaDate = new Date(tracking.estimated_arrival_time);
          const now = new Date();
          const diffMinutes = Math.max(0, Math.floor((etaDate.getTime() - now.getTime()) / (1000 * 60)));
          setEta(diffMinutes === 0 ? 'Arriving now' : `${diffMinutes} min`);
        }
      }
    });

    return () => {
      if (channel) channel.unsubscribe();
    };
  }, [job.id]);

  const handleUpdateETA = () => {
    toast.success('ETA updated and sent to tenant');
  };

  const handleConfirmArrival = async () => {
    if (!user?.id) return;
    
    // This would normally check if we're actually at the location
    toast.success('Arrival confirmed!');
    onArrived();
  };

  const handleLeaveNow = () => {
    toast.success('Departure time logged');
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-red-600 via-black to-red-900">
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_50%)]"></div>
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-black/20 backdrop-blur-sm">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="text-center">
            <p className="text-white font-semibold">Navigation</p>
            <p className="text-white/70 text-sm">{currentTime.toLocaleTimeString()}</p>
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Map Area */}
        <div className="flex-1 relative bg-black/10 backdrop-blur-sm">
          <div className="absolute inset-4 bg-black/30 rounded-2xl border border-white/20 flex items-center justify-center">
            <div className="text-center text-white">
              <MapPin className="h-16 w-16 mx-auto mb-4 text-red-400" />
              <p className="text-lg font-semibold mb-2">Navigation Active</p>
              <p className="text-white/70 text-sm">Real-time tracking enabled</p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <Car className="h-4 w-4 animate-pulse text-blue-400" />
                <span className="text-sm text-blue-400">En Route</span>
              </div>
            </div>
          </div>

          {/* Route Indicator */}
          <div className="absolute top-4 left-4 right-4">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-3">
                <div className="flex items-center gap-3 text-white">
                  <Route className="h-5 w-5 text-red-400" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{job.propertyName}</p>
                    <p className="text-xs text-white/70">{job.propertyAddress}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-green-400">{distance}</p>
                    <p className="text-xs text-white/70">away</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* ETA and Controls */}
        <div className="p-4 bg-black/20 backdrop-blur-sm border-t border-white/10">
          {/* ETA Display */}
          <Card className="mb-4 bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-3">
              <div className="space-y-3">
                {/* ETA Row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Timer className="h-5 w-5 text-blue-400" />
                    <span className="text-sm text-white/70">ETA</span>
                  </div>
                  <div className="text-lg font-bold text-blue-400">
                    {eta === 'Calculating...' ? '...' : eta}
                  </div>
                </div>
                
                {/* Travel Time Row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-green-400" />
                    <span className="text-sm text-white/70">Travel Time</span>
                  </div>
                  <div className="text-lg font-bold text-green-400">
                    {travelTime}
                  </div>
                </div>
                
                {/* Distance Row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-red-400" />
                    <span className="text-sm text-white/70">Distance</span>
                  </div>
                  <div className="text-lg font-bold text-red-400">
                    {distance}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-3">
            <Button 
              onClick={handleUpdateETA}
              className="h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              <Clock className="h-5 w-5 mr-2" />
              Update ETA
            </Button>
            <Button 
              onClick={() => window.open(`tel:${job.tenantPhone}`)}
              className="h-12 bg-green-600 hover:bg-green-700 text-white font-semibold"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call Tenant
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button 
              onClick={handleLeaveNow}
              variant="outline"
              className="h-12 bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <Navigation className="h-5 w-5 mr-2" />
              Leave Now
            </Button>
            <Button 
              onClick={handleConfirmArrival}
              className="h-12 bg-red-600 hover:bg-red-700 text-white font-semibold"
            >
              <CheckCircle className="h-5 w-5 mr-2" />
              Confirm Arrival
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavigationPage;