import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  category: string;
  created_at: string;
  updated_at: string;
  photos?: string[];
}

export const useTenantMaintenanceRequests = (tenantProfileId: string) => {
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);
        
        // First get the tenant profile to find their property
        const { data: profile } = await supabase
          .from('tenant_profiles')
          .select('property_id')
          .eq('id', tenantProfileId)
          .single();

        if (!profile?.property_id) {
          setRequests([]);
          return;
        }

        // Fetch maintenance requests for this property
        const { data, error: fetchError } = await supabase
          .from('maintenance_requests')
          .select('*')
          .eq('property_id', profile.property_id)
          .order('created_at', { ascending: false })
          .limit(10);

        if (fetchError) throw fetchError;

        setRequests(data || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching maintenance requests:', err);
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    if (tenantProfileId) {
      fetchRequests();

      // Subscribe to real-time updates
      const channel = supabase
        .channel('tenant_maintenance_requests')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'maintenance_requests',
          },
          () => {
            fetchRequests();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [tenantProfileId]);

  return { requests, loading, error };
};
