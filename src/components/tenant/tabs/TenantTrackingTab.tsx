import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { supabase } from '@/integrations/supabase/client';
import { 
  MapPin, 
  Clock, 
  User, 
  Phone,
  Navigation,
  CheckCircle,
  Truck
} from 'lucide-react';
import EmptyState from '../components/EmptyState';
import TenantSecurityBadge from '../components/TenantSecurityBadge';

interface TenantProfile {
  id: string;
}

interface TechnicianTracking {
  id: string;
  current_location: any;
  estimated_arrival: string;
  status: 'assigned' | 'en_route' | 'arrived' | 'in_progress' | 'completed';
  maintenance_request: {
    id: string;
    title: string;
    priority: string;
    type: string;
  };
  technician: {
    id: string;
    name: string;
    phone?: string;
  };
  vendor_company: {
    company_name: string;
  };
}

interface TenantTrackingTabProps {
  tenantProfile: TenantProfile;
}

const TenantTrackingTab: React.FC<TenantTrackingTabProps> = ({ tenantProfile }) => {
  const [trackingData, setTrackingData] = useState<TechnicianTracking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrackingData();
    
    // Set up real-time subscription for tracking updates
    const channel = supabase
      .channel('technician_tracking')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'tenant_technician_tracking'
        },
        () => {
          loadTrackingData();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [tenantProfile.id]);

  const loadTrackingData = async () => {
    try {
      console.log('Loading tracking data for tenant:', tenantProfile.id);
      
      // Get active maintenance requests for this tenant
      const { data: requests, error: requestsError } = await supabase
        .from('maintenance_requests')
        .select('id, title, status, priority, created_at, tenant_profile_id')
        .eq('tenant_profile_id', tenantProfile.id)
        .in('status', ['pending', 'submitted', 'scheduled', 'in_progress']);

      console.log('Found requests:', requests);
      
      if (requestsError) {
        console.error('Error loading requests:', requestsError);
        throw requestsError;
      }

      if (!requests || requests.length === 0) {
        console.log('No active requests found for tenant');
        setTrackingData([]);
        setLoading(false);
        return;
      }

      const requestIds = requests.map(r => r.id);

      // Get tracking data for these requests
      const { data: tracking, error: trackingError } = await supabase
        .from('tenant_technician_tracking')
        .select(`
          *,
          maintenance_request:maintenance_requests(id, title, priority, type),
          technician:profiles!technician_id(id, name),
          vendor_company:vendorshield_companies(company_name)
        `)
        .in('maintenance_request_id', requestIds)
        .eq('is_visible_to_tenant', true)
        .neq('status', 'completed');

      if (trackingError) throw trackingError;
      setTrackingData(tracking as any || []);
    } catch (error) {
      console.error('Error loading tracking data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'arrived':
        return 'bg-primary/10 text-primary';
      case 'en_route':
        return 'bg-yellow-100 text-yellow-800';
      case 'assigned':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return CheckCircle;
      case 'in_progress':
        return User;
      case 'arrived':
        return MapPin;
      case 'en_route':
        return Truck;
      case 'assigned':
        return Clock;
      default:
        return Clock;
    }
  };

  const formatStatus = (status: string) => {
    switch (status) {
      case 'en_route':
        return 'On the way';
      case 'in_progress':
        return 'Working on it';
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  const calculateETA = (estimatedArrival: string) => {
    const eta = new Date(estimatedArrival);
    const now = new Date();
    const diffMs = eta.getTime() - now.getTime();
    
    if (diffMs <= 0) return 'Arriving now';
    
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 60) {
      return `${diffMins} min${diffMins !== 1 ? 's' : ''}`;
    }
    
    const diffHours = Math.floor(diffMins / 60);
    const remainingMins = diffMins % 60;
    
    if (remainingMins === 0) {
      return `${diffHours} hour${diffHours !== 1 ? 's' : ''}`;
    }
    
    return `${diffHours}h ${remainingMins}m`;
  };

  if (loading) {
    return (
      <div className="p-4 space-y-4">
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="h-32 bg-gray-200 rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 py-4">
      {/* Header */}
      <div className="px-4">
        <h2 className="text-xl font-semibold flex items-center gap-2 text-foreground">
          <MapPin className="h-5 w-5 text-primary" />
          Live Tracking
        </h2>
        <p className="text-sm text-muted-foreground">
          Track your technicians in real-time
        </p>
      </div>

      {/* Security Badge - Shows when technician is nearby */}
      <TenantSecurityBadge tenantProfileId={tenantProfile.id} />

      {/* Show recent requests even if not yet assigned */}
      <div className="px-4 space-y-3">
        {trackingData.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <MapPin className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                No active service calls to track at the moment.
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                New requests will appear here once assigned to a technician.
              </p>
            </CardContent>
          </Card>
        ) : (
          trackingData.map((tracking) => {
            const StatusIcon = getStatusIcon(tracking.status);
            
            return (
              <Card key={tracking.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-base">
                        {tracking.maintenance_request.title}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {tracking.vendor_company.company_name}
                      </p>
                    </div>
                    <Badge className={getStatusColor(tracking.status)}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {formatStatus(tracking.status)}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0 space-y-4">
                  {/* Technician Info */}
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>
                        <User className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">{tracking.technician.name}</p>
                      <p className="text-sm text-muted-foreground">Technician</p>
                    </div>
                    {tracking.technician.phone && (
                      <Phone className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>

                  {/* ETA and Location */}
                  {tracking.status === 'en_route' && tracking.estimated_arrival && (
                    <div className="bg-muted/50 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">ETA</span>
                        </div>
                        <span className="text-sm font-bold text-primary">
                          {calculateETA(tracking.estimated_arrival)}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Status-specific information */}
                  {tracking.status === 'arrived' && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-green-800">
                        <CheckCircle className="h-4 w-4" />
                        <span className="text-sm font-medium">
                          Technician has arrived at your location
                        </span>
                      </div>
                    </div>
                  )}

                  {tracking.status === 'in_progress' && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-blue-800">
                        <User className="h-4 w-4" />
                        <span className="text-sm font-medium">
                          Work in progress
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Current Location (if en_route) */}
                  {tracking.status === 'en_route' && tracking.current_location && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Navigation className="h-4 w-4" />
                      <span>Live tracking active</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};

export default TenantTrackingTab;