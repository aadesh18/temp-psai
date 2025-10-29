import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { 
  MapPin, 
  Clock, 
  Navigation, 
  Phone,
  Shield,
  CheckCircle,
  AlertTriangle,
  Car,
  User
} from 'lucide-react';
import { toast } from 'sonner';

interface TechnicianLocation {
  id: string;
  technician_id: string;
  latitude: number;
  longitude: number;
  accuracy?: number;
  speed?: number;
  bearing?: number;
  timestamp: string;
  is_active: boolean;
}

interface TechnicianETA {
  id: string;
  estimated_arrival: string;
  distance_miles: number;
  last_updated: string;
}

interface VirtualNameTagSession {
  id: string;
  session_token: string;
  verification_code: string;
  technician_photo_url?: string;
  is_verified: boolean;
  verification_timestamp?: string;
}

interface LiveTrackingProps {
  maintenanceRequestId: string;
  tenantProfileId: string;
}

const LiveTracking: React.FC<LiveTrackingProps> = ({ 
  maintenanceRequestId, 
  tenantProfileId 
}) => {
  const [technicianLocation, setTechnicianLocation] = useState<TechnicianLocation | null>(null);
  const [eta, setEta] = useState<TechnicianETA | null>(null);
  const [nameTagSession, setNameTagSession] = useState<VirtualNameTagSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    loadTrackingData();
    
    // Set up real-time subscriptions
    const locationChannel = supabase
      .channel(`technician_location_${maintenanceRequestId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'technician_locations',
          filter: `maintenance_request_id=eq.${maintenanceRequestId}`
        },
        (payload) => {
          console.log('Location update received:', payload);
          if (payload.new) {
            setTechnicianLocation(payload.new as TechnicianLocation);
            setLastUpdated(new Date());
          }
        }
      )
      .subscribe();

    const etaChannel = supabase
      .channel(`technician_eta_${maintenanceRequestId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'technician_etas',
          filter: `maintenance_request_id=eq.${maintenanceRequestId}`
        },
        (payload) => {
          console.log('ETA update received:', payload);
          if (payload.new) {
            setEta(payload.new as TechnicianETA);
            setLastUpdated(new Date());
          }
        }
      )
      .subscribe();

    const alertChannel = supabase
      .channel(`geofence_alerts_${maintenanceRequestId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'geofence_alerts',
          filter: `maintenance_request_id=eq.${maintenanceRequestId}`
        },
        (payload) => {
          console.log('Geofence alert received:', payload);
          if (payload.new?.alert_type === 'arrival') {
            toast.success('🚚 Your technician has arrived!', {
              description: 'Please be ready to provide access to your property.',
              duration: 10000
            });
          }
        }
      )
      .subscribe();

    // Refresh data every 30 seconds
    const interval = setInterval(loadTrackingData, 30000);

    return () => {
      supabase.removeChannel(locationChannel);
      supabase.removeChannel(etaChannel);
      supabase.removeChannel(alertChannel);
      clearInterval(interval);
    };
  }, [maintenanceRequestId]);

  const loadTrackingData = async () => {
    try {
      // Load latest technician location
      const { data: locationData, error: locationError } = await supabase
        .from('technician_locations')
        .select('*')
        .eq('maintenance_request_id', maintenanceRequestId)
        .eq('is_active', true)
        .order('timestamp', { ascending: false })
        .limit(1)
        .single();

      if (locationError && locationError.code !== 'PGRST116') {
        console.error('Error loading location:', locationError);
      } else if (locationData) {
        setTechnicianLocation(locationData);
      }

      // Load ETA
      const { data: etaData, error: etaError } = await supabase
        .from('technician_etas')
        .select('*')
        .eq('maintenance_request_id', maintenanceRequestId)
        .single();

      if (etaError && etaError.code !== 'PGRST116') {
        console.error('Error loading ETA:', etaError);
      } else if (etaData) {
        setEta(etaData);
      }

      // Load virtual name tag session
      const { data: sessionData, error: sessionError } = await supabase
        .from('virtual_name_tag_sessions')
        .select('*')
        .eq('maintenance_request_id', maintenanceRequestId)
        .eq('tenant_profile_id', tenantProfileId)
        .gte('expires_at', new Date().toISOString())
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (sessionError && sessionError.code !== 'PGRST116') {
        console.error('Error loading name tag session:', sessionError);
      } else if (sessionData) {
        setNameTagSession(sessionData);
      }

      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error loading tracking data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTimeUntilArrival = () => {
    if (!eta) return null;
    
    const now = new Date();
    const arrivalTime = new Date(eta.estimated_arrival);
    const diffMs = arrivalTime.getTime() - now.getTime();
    const diffMinutes = Math.round(diffMs / 60000);
    
    if (diffMinutes < 0) return 'Arrived';
    if (diffMinutes < 60) return `${diffMinutes} min`;
    
    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;
    return `${hours}h ${minutes}m`;
  };

  const getLocationUpdateStatus = () => {
    if (!technicianLocation) return 'No location data';
    
    const locationTime = new Date(technicianLocation.timestamp);
    const now = new Date();
    const diffMinutes = Math.round((now.getTime() - locationTime.getTime()) / 60000);
    
    if (diffMinutes < 2) return 'Live';
    if (diffMinutes < 10) return `${diffMinutes} min ago`;
    return 'Last seen ' + locationTime.toLocaleTimeString();
  };

  const getStatusColor = () => {
    if (!technicianLocation) return 'text-gray-500';
    
    const locationTime = new Date(technicianLocation.timestamp);
    const now = new Date();
    const diffMinutes = Math.round((now.getTime() - locationTime.getTime()) / 60000);
    
    if (diffMinutes < 2) return 'text-green-600';
    if (diffMinutes < 10) return 'text-blue-600';
    return 'text-gray-500';
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-center space-y-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Live Status Header */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${technicianLocation ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
              <span>Live Tracking</span>
            </div>
            <Badge variant="outline" className={getStatusColor()}>
              {getLocationUpdateStatus()}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">ETA</p>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-blue-500" />
                <span className="font-semibold">
                  {eta ? getTimeUntilArrival() : 'Calculating...'}
                </span>
              </div>
            </div>
            
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Distance</p>
              <div className="flex items-center gap-2">
                <Navigation className="h-4 w-4 text-purple-500" />
                <span className="font-semibold">
                  {eta ? `${eta.distance_miles} mi` : '--'}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Virtual Name Tag */}
      {nameTagSession && (
        <Card className="border-blue-200 bg-blue-50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-blue-800">
              <Shield className="h-5 w-5" />
              Security Verification
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                {nameTagSession.technician_photo_url ? (
                  <img 
                    src={nameTagSession.technician_photo_url}
                    alt="Technician"
                    className="w-12 h-12 rounded-full object-cover border-2 border-blue-200"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-blue-200 flex items-center justify-center">
                    <User className="h-6 w-6 text-blue-600" />
                  </div>
                )}
                
                <div className="flex-1">
                  <p className="font-medium text-blue-800">
                    Verified Technician
                  </p>
                  <div className="flex items-center gap-2">
                    {nameTagSession.is_verified ? (
                      <>
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm text-green-600">Identity Verified</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        <span className="text-sm text-yellow-600">Verification Pending</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-3 border border-blue-200">
                <p className="text-sm text-muted-foreground mb-1">Verification Code</p>
                <p className="text-2xl font-bold text-center tracking-wider text-blue-800">
                  {nameTagSession.verification_code}
                </p>
                <p className="text-xs text-center text-muted-foreground mt-1">
                  Verify this code with your technician
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Location & Movement */}
      {technicianLocation && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Car className="h-5 w-5" />
              Technician Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-red-500" />
                  <span className="text-sm">GPS Coordinates</span>
                </div>
                <span className="text-sm font-mono">
                  {technicianLocation.latitude.toFixed(4)}, {technicianLocation.longitude.toFixed(4)}
                </span>
              </div>
              
              {technicianLocation.speed && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Navigation className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Speed</span>
                  </div>
                  <span className="text-sm font-semibold">
                    {Math.round(technicianLocation.speed)} mph
                  </span>
                </div>
              )}
              
              {technicianLocation.accuracy && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">GPS Accuracy</span>
                  <span className="text-sm">
                    ±{Math.round(technicianLocation.accuracy)}m
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="flex gap-2">
        <Button variant="outline" className="flex-1 gap-2">
          <Phone className="h-4 w-4" />
          Call Technician
        </Button>
        <Button variant="outline" className="flex-1 gap-2">
          <MapPin className="h-4 w-4" />
          View on Map
        </Button>
      </div>

      {lastUpdated && (
        <p className="text-xs text-center text-muted-foreground">
          Last updated: {lastUpdated.toLocaleTimeString()}
        </p>
      )}
    </div>
  );
};

export default LiveTracking;