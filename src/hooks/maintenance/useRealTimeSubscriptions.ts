
import { useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export const useRealTimeSubscriptions = (refreshData: () => void) => {
  useEffect(() => {
    // Set up real-time subscriptions
    const maintenanceChannel = supabase
      .channel('maintenance-updates')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'maintenance_requests' }, () => {
        refreshData();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'maintenance_teams' }, () => {
        refreshData();
      })
      .subscribe();

    const interval = setInterval(refreshData, 30000); // Refresh every 30 seconds

    return () => {
      supabase.removeChannel(maintenanceChannel);
      clearInterval(interval);
    };
  }, [refreshData]);
};
