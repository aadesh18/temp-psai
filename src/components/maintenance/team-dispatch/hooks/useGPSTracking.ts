
import { useState, useEffect, useCallback } from 'react';
import { locationService, LocationOptions } from '@/services/locationService';
import { useToast } from '@/hooks/use-toast';

export interface GPSTrackingState {
  isSupported: boolean;
  isTracking: boolean;
  hasPermission: boolean;
  currentPosition: GeolocationPosition | null;
  error: string | null;
}

export const useGPSTracking = (teamMemberId?: string) => {
  const [state, setState] = useState<GPSTrackingState>({
    isSupported: locationService.isSupported(),
    isTracking: false,
    hasPermission: false,
    currentPosition: null,
    error: null
  });

  const { toast } = useToast();

  // Request location permission
  const requestPermission = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, error: null }));
      const granted = await locationService.requestPermission();
      
      setState(prev => ({ ...prev, hasPermission: granted }));
      
      if (!granted) {
        toast({
          title: 'Location Permission Required',
          description: 'Please enable location access to use GPS tracking.',
          variant: 'destructive',
        });
      }
      
      return granted;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to request location permission';
      setState(prev => ({ ...prev, error: errorMessage }));
      toast({
        title: 'Location Error',
        description: errorMessage,
        variant: 'destructive',
      });
      return false;
    }
  }, [toast]);

  // Get current position once
  const getCurrentPosition = useCallback(async (options?: LocationOptions) => {
    try {
      setState(prev => ({ ...prev, error: null }));
      const position = await locationService.getCurrentPosition(options);
      setState(prev => ({ ...prev, currentPosition: position }));
      return position;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to get current position';
      setState(prev => ({ ...prev, error: errorMessage }));
      throw error;
    }
  }, []);

  // Start continuous tracking
  const startTracking = useCallback(async (memberId?: string, options?: LocationOptions) => {
    const targetMemberId = memberId || teamMemberId;
    
    if (!targetMemberId) {
      toast({
        title: 'Error',
        description: 'Team member ID is required to start tracking.',
        variant: 'destructive',
      });
      return false;
    }

    try {
      // Request permission first if not already granted
      if (!state.hasPermission) {
        const granted = await requestPermission();
        if (!granted) return false;
      }

      await locationService.startTracking(targetMemberId, options);
      setState(prev => ({ ...prev, isTracking: true, error: null }));
      
      toast({
        title: 'GPS Tracking Started',
        description: 'Your location is now being tracked.',
      });
      
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to start tracking';
      setState(prev => ({ ...prev, error: errorMessage }));
      toast({
        title: 'Tracking Error',
        description: errorMessage,
        variant: 'destructive',
      });
      return false;
    }
  }, [teamMemberId, state.hasPermission, requestPermission, toast]);

  // Stop tracking
  const stopTracking = useCallback(() => {
    locationService.stopTracking();
    setState(prev => ({ ...prev, isTracking: false }));
    
    toast({
      title: 'GPS Tracking Stopped',
      description: 'Location tracking has been disabled.',
    });
  }, [toast]);

  // Check tracking status on mount
  useEffect(() => {
    const status = locationService.getTrackingStatus();
    setState(prev => ({ ...prev, isTracking: status.isTracking }));
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (state.isTracking) {
        locationService.stopTracking();
      }
    };
  }, [state.isTracking]);

  return {
    ...state,
    requestPermission,
    getCurrentPosition,
    startTracking,
    stopTracking
  };
};
