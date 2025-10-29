import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { SecuritySession } from '../types';

export const useSecuritySession = (tenantProfileId: string) => {
  const [session, setSession] = useState<SecuritySession | null>(null);
  const [loading, setLoading] = useState(true);

  const determineProximityStatus = (distanceMiles: number | null): 'far' | 'approaching' | 'nearby' | 'verified' => {
    if (!distanceMiles) return 'far';
    if (distanceMiles < 0.1) return 'nearby';
    if (distanceMiles < 1) return 'approaching';
    return 'far';
  };

  const loadActiveSession = async () => {
    try {
      const { data, error } = await supabase
        .from('virtual_name_tag_sessions')
        .select('*')
        .eq('tenant_profile_id', tenantProfileId)
        .eq('is_verified', false)
        .gt('expires_at', new Date().toISOString())
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        const [technicianData, maintenanceData] = await Promise.all([
          supabase.from('profiles').select('name').eq('id', data.technician_id).single(),
          supabase.from('maintenance_requests').select('work_order_number').eq('id', data.maintenance_request_id).single()
        ]);

        setSession({
          ...data,
          technician_name: technicianData.data?.name || 'Technician',
          technician_company: 'PropertyShield Vendor',
          work_order_number: maintenanceData.data?.work_order_number || 'N/A',
          distance_miles: null,
          status: determineProximityStatus(null)
        });
      }
    } catch (error) {
      console.error('Error loading security session:', error);
    } finally {
      setLoading(false);
    }
  };

  const setupRealtimeSubscription = () => {
    const channel = supabase
      .channel('tenant_security_badge')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'virtual_name_tag_sessions',
          filter: `tenant_profile_id=eq.${tenantProfileId}`
        },
        (payload) => {
          if (payload.eventType === 'INSERT' || payload.eventType === 'UPDATE') {
            const newSession = payload.new as any;
            if (!newSession.is_verified && new Date(newSession.expires_at) > new Date()) {
              setSession({
                ...newSession,
                technician_name: newSession.technician?.name || 'Technician',
                technician_company: newSession.vendor_company?.company_name || 'Service Provider',
                work_order_number: newSession.maintenance_request?.work_order_number || 'N/A',
                status: determineProximityStatus(newSession.distance_miles)
              });
              
              if (payload.eventType === 'INSERT' || (payload.eventType === 'UPDATE' && newSession.distance_miles < 0.1)) {
                toast.success(`🚗 ${newSession.technician_name} is nearby!`, {
                  description: 'Check your Security Badge to verify their identity'
                });
                
                if ('vibrate' in navigator) {
                  navigator.vibrate([200, 100, 200]);
                }
              }
            } else if (newSession.is_verified) {
              setSession(null);
            }
          } else if (payload.eventType === 'DELETE') {
            setSession(null);
          }
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'geofence_alerts'
        },
        (payload) => {
          const alert = payload.new as any;
          if (alert.alert_type === 'arrival' && session?.maintenance_request_id === alert.metadata?.maintenance_request_id) {
            toast.success('🚗 Technician has arrived!', {
              description: 'They are at your door'
            });
            if ('vibrate' in navigator) {
              navigator.vibrate([200, 100, 200, 100, 200]);
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  useEffect(() => {
    loadActiveSession();
    setupRealtimeSubscription();
  }, [tenantProfileId]);

  return { session, setSession, loading };
};
