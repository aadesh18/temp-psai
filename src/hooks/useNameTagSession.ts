import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { locationService } from '@/services/locationService';
import { toast } from 'sonner';

interface UseNameTagSessionProps {
  isVisible: boolean;
  userId?: string;
  activeJobId?: string;
  technicianName?: string;
  workOrderNumber?: string;
}

export const useNameTagSession = ({
  isVisible,
  userId,
  activeJobId,
  technicianName,
  workOrderNumber
}: UseNameTagSessionProps) => {
  const [isGeofencing, setIsGeofencing] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [locationUpdateInterval, setLocationUpdateInterval] = useState<NodeJS.Timeout | null>(null);
  const [ending, setEnding] = useState(false);

  // Generate verification code based on job and user
  const generateVerificationCode = () => {
    const jobId = activeJobId?.slice(-4) || '0000';
    const userIdCode = userId?.slice(-2) || '00';
    return `${jobId.toUpperCase()}${userIdCode}`;
  };

  const invokeWithTimeout = <T,>(promise: Promise<T>, ms = 4000): Promise<T> => {
    return Promise.race([
      promise,
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error('Request timed out')), ms))
    ]) as Promise<T>;
  };

  const endSessionRequest = async (token: string) => {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const { data, error } = await invokeWithTimeout(
          supabase.functions.invoke('virtual-name-tag', {
            body: {
              action: 'end-session',
              sessionToken: token
            }
          })
        );
        if (error) throw error;
        if ((data as any)?.error) throw new Error((data as any)?.error);
        return;
      } catch (err) {
        console.warn(`end-session attempt ${attempt} failed`, err);
        if (attempt === 2) throw err;
        await new Promise((r) => setTimeout(r, 1200));
      }
    }
  };

  const createSecuritySession = async () => {
    try {
      const { data: jobData } = await supabase
        .from('maintenance_requests')
        .select('tenant_profile_id')
        .eq('id', activeJobId)
        .single();

      if (!jobData?.tenant_profile_id) {
        toast.error('Cannot create security session - tenant not found');
        return;
      }

      const { data: sessionData, error: sessionError } = await supabase.functions.invoke('virtual-name-tag', {
        body: {
          action: 'create',
          maintenanceRequestId: activeJobId,
          tenantProfileId: jobData.tenant_profile_id,
          technicianId: userId,
          technicianName: technicianName || 'Technician',
          workOrderNumber: workOrderNumber || '#N/A'
        }
      });

      if (sessionError) throw sessionError;

      setSessionToken(sessionData.sessionToken);
      toast.success('Security badge activated - tenant will be notified when you\'re nearby');
      startGeofencing(sessionData.sessionToken);
    } catch (error) {
      console.error('Error creating security session:', error);
      toast.error('Failed to activate security badge');
    }
  };

  const startGeofencing = async (token: string) => {
    try {
      const hasPermission = await locationService.requestPermission();
      if (!hasPermission) {
        toast.error('Location permission required for security verification');
        return;
      }

      const position = await locationService.getCurrentPosition();
      const location = { lat: position.coords.latitude, lng: position.coords.longitude };
      setCurrentLocation(location);

      if (userId) {
        await locationService.startTracking(userId);
        setIsGeofencing(true);
        await updateSessionLocation(token, location);

        const interval = setInterval(async () => {
          try {
            const pos = await locationService.getCurrentPosition();
            const newLocation = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            setCurrentLocation(newLocation);
            await updateSessionLocation(token, newLocation);
          } catch (err) {
            console.error('Error updating location:', err);
          }
        }, 5000);

        setLocationUpdateInterval(interval);
      }
    } catch (error) {
      console.error('Geofencing setup failed:', error);
      toast.error('Failed to activate geofencing');
    }
  };

  const updateSessionLocation = async (token: string, location: { lat: number; lng: number }) => {
    try {
      await supabase.functions.invoke('virtual-name-tag', {
        body: { action: 'update-location', sessionToken: token, location }
      });
    } catch (error) {
      console.error('Error updating location:', error);
    }
  };

  const endSession = async () => {
    if (ending) return;
    setEnding(true);

    const token = sessionToken;
    if (locationUpdateInterval) clearInterval(locationUpdateInterval);
    locationService.stopTracking();
    setIsGeofencing(false);
    setSessionToken(null);

    try {
      if (token) {
        await endSessionRequest(token);
      }
      toast.success('Security session ended successfully');
    } catch (error) {
      console.error('Error ending session:', error);
      toast.warning?.('We\'ll finish ending the session in the background');
    } finally {
      setEnding(false);
    }
  };

  const cleanup = () => {
    if (locationUpdateInterval) clearInterval(locationUpdateInterval);
    locationService.stopTracking();
  };

  useEffect(() => {
    if (isVisible && userId && activeJobId) {
      createSecuritySession();
    }
    return cleanup;
  }, [isVisible, userId, activeJobId]);

  return {
    isGeofencing,
    currentLocation,
    sessionToken,
    ending,
    generateVerificationCode,
    endSession,
    cleanup
  };
};
