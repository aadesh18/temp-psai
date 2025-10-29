import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  MapPin, 
  Clock, 
  Navigation, 
  Phone, 
  Car, 
  CheckCircle,
  Circle,
  Route,
  Timer,
  User
} from 'lucide-react';
import { jobTrackingService } from '@/services/jobTrackingService';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';

interface JobTrackingData {
  id: string;
  maintenance_request_id: string;
  technician_id: string;
  status: string;
  latitude: number;
  longitude: number;
  distance_to_property?: number;
  estimated_arrival_time?: string;
  timestamp: string;
}

interface JobDetails {
  id: string;
  title: string;
  property_name: string;
  property_address: string;
  tenant_phone: string;
  accepted_at?: string;
  en_route_at?: string;
  estimated_arrival_time?: string;
  technician_name?: string;
}

interface JobTrackingDashboardProps {
  jobId: string;
}

const JobTrackingDashboard: React.FC<JobTrackingDashboardProps> = ({ jobId }) => {
  const { user } = useAuth();
  const [trackingData, setTrackingData] = useState<JobTrackingData[]>([]);
  const [jobDetails, setJobDetails] = useState<JobDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadJobData();
    
    // Subscribe to real-time tracking updates
    const trackingChannel = jobTrackingService.subscribeToJobTracking(jobId, (payload) => {
      console.log('Real-time tracking update:', payload);
      if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
        loadJobData(); // Refresh data
      }
    });

    return () => {
      supabase.removeChannel(trackingChannel);
    };
  }, [jobId]);

  const loadJobData = async () => {
    try {
      // Load job details
      const { data: job, error: jobError } = await supabase
        .from('maintenance_requests')
        .select(`
          *,
          properties!inner (name, address),
          profiles!maintenance_requests_accepted_by_fkey (name)
        `)
        .eq('id', jobId)
        .single();

      if (jobError) throw jobError;

      if (job) {
        setJobDetails({
          id: job.id,
          title: job.title,
          property_name: (job.properties as any)?.name || 'Unknown Property',
          property_address: (job.properties as any)?.address || 'Address not available',
          tenant_phone: '+1-555-0000', // Would come from tenant data
          accepted_at: job.accepted_at,
          en_route_at: job.en_route_at,
          estimated_arrival_time: job.estimated_arrival_time,
          technician_name: (job.profiles as any)?.name || 'Technician'
        });
      }

      // Load tracking data
      const tracking = await jobTrackingService.getJobTracking(jobId);
      setTrackingData(tracking);

    } catch (error) {
      console.error('Error loading job data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted': return 'bg-green-500';
      case 'en_route': return 'bg-blue-500';
      case 'arrived': return 'bg-purple-500';
      case 'completed': return 'bg-gray-500';
      default: return 'bg-yellow-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted': return CheckCircle;
      case 'en_route': return Car;
      case 'arrived': return MapPin;
      case 'completed': return CheckCircle;
      default: return Circle;
    }
  };

  const formatDistance = (distance?: number) => {
    if (!distance) return 'Unknown';
    if (distance < 1) return `${Math.round(distance * 1000)}m`;
    return `${distance.toFixed(1)}km`;
  };

  const formatETA = (eta?: string) => {
    if (!eta) return 'Calculating...';
    const etaDate = new Date(eta);
    const now = new Date();
    const diffMinutes = Math.max(0, Math.floor((etaDate.getTime() - now.getTime()) / (1000 * 60)));
    
    if (diffMinutes === 0) return 'Arriving now';
    if (diffMinutes < 60) return `${diffMinutes} min`;
    return `${Math.floor(diffMinutes / 60)}h ${diffMinutes % 60}m`;
  };

  const latestTracking = trackingData[0];

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!jobDetails) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">Job not found</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Job Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Route className="h-5 w-5" />
              Live Job Tracking
            </CardTitle>
            <Badge variant="outline" className="animate-pulse">
              Live
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold text-lg">{jobDetails.title}</h3>
            <p className="text-muted-foreground">{jobDetails.property_name}</p>
            <p className="text-sm text-muted-foreground">{jobDetails.property_address}</p>
          </div>

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{jobDetails.technician_name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>{jobDetails.tenant_phone}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Job Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex flex-col items-center gap-2">
              <CheckCircle className="h-6 w-6 text-green-500" />
              <span className="text-xs">Accepted</span>
              {jobDetails.accepted_at && (
                <span className="text-xs text-muted-foreground">
                  {new Date(jobDetails.accepted_at).toLocaleTimeString()}
                </span>
              )}
            </div>
            
            <div className="flex-1 h-px bg-border mx-4"></div>
            
            <div className="flex flex-col items-center gap-2">
              {latestTracking?.status === 'en_route' ? (
                <Car className="h-6 w-6 text-blue-500 animate-pulse" />
              ) : jobDetails.en_route_at ? (
                <CheckCircle className="h-6 w-6 text-green-500" />
              ) : (
                <Circle className="h-6 w-6 text-muted-foreground" />
              )}
              <span className="text-xs">En Route</span>
              {jobDetails.en_route_at && (
                <span className="text-xs text-muted-foreground">
                  {new Date(jobDetails.en_route_at).toLocaleTimeString()}
                </span>
              )}
            </div>
            
            <div className="flex-1 h-px bg-border mx-4"></div>
            
            <div className="flex flex-col items-center gap-2">
              <Circle className="h-6 w-6 text-muted-foreground" />
              <span className="text-xs">Arrived</span>
            </div>
            
            <div className="flex-1 h-px bg-border mx-4"></div>
            
            <div className="flex flex-col items-center gap-2">
              <Circle className="h-6 w-6 text-muted-foreground" />
              <span className="text-xs">Complete</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Tracking Info */}
      {latestTracking && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Navigation className="h-5 w-5" />
              Current Location
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Distance to Property</span>
                </div>
                <p className="text-xl font-bold">
                  {formatDistance(latestTracking.distance_to_property)}
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Timer className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Estimated Arrival</span>
                </div>
                <p className="text-xl font-bold text-blue-600">
                  {formatETA(latestTracking.estimated_arrival_time)}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Last Update:</span>
                <span>{new Date(latestTracking.timestamp).toLocaleString()}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" size="sm">
              <Phone className="h-4 w-4 mr-2" />
              Call Technician
            </Button>
            <Button variant="outline" size="sm">
              <MapPin className="h-4 w-4 mr-2" />
              View on Map
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default JobTrackingDashboard;