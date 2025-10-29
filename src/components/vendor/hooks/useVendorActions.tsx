import React from 'react';
import { toast } from 'sonner';

interface UseVendorActionsProps {
  clockIn: () => Promise<any>;
  clockOut: () => Promise<any>;
  startBreak: (breakType: any) => Promise<any>;
  endBreak: () => Promise<any>;
  completeJob: (jobId: string) => Promise<void>;
  acceptJob: () => void;
  emergencyAlertRef: React.RefObject<{ stopAllSounds: () => void; acknowledgeAlert: (alertId: string) => void }>;
}

export const useVendorActions = ({
  clockIn,
  clockOut,
  startBreak,
  endBreak,
  completeJob,
  acceptJob,
  emergencyAlertRef,
}: UseVendorActionsProps) => {
  const handleTimeAction = async (action: string): Promise<void> => {
    try {
      console.log('[useVendorActions] handleTimeAction called with:', action);
      switch (action) {
        case 'clock_in':
          console.log('[useVendorActions] Executing clockIn...');
          await clockIn();
          console.log('[useVendorActions] clockIn completed');
          break;
        case 'clock_out':
          console.log('[useVendorActions] Executing clockOut...');
          await clockOut();
          console.log('[useVendorActions] clockOut completed');
          break;
        case 'break_start':
          console.log('[useVendorActions] Executing startBreak...');
          await startBreak('15_minute');
          console.log('[useVendorActions] startBreak completed');
          break;
        case 'break_end':
        case 'lunch_end':
          console.log('[useVendorActions] Executing endBreak...');
          await endBreak();
          console.log('[useVendorActions] endBreak completed');
          break;
      }
    } catch (error) {
      console.error('[useVendorActions] Time tracking error:', error);
      toast.error('Failed to update time status');
    }
  };

  const handleBreakAction = async (breakType: any) => {
    try {
      await startBreak(breakType);
    } catch (error) {
      toast.error('Failed to start break');
    }
  };

  const handleAcceptJob = () => {
    console.log('Job accepted - stopping all emergency alert sounds IMMEDIATELY');
    
    // CRITICAL: Stop all sounds first, before any other operations
    emergencyAlertRef.current?.stopAllSounds();
    
    // CRITICAL: Acknowledge the alert to close the banner
    emergencyAlertRef.current?.acknowledgeAlert('a1b2c3d4-e5f6-7890-abcd-ef1234567890');
    
    // Clear any interval-based sounds that might be running
    const intervals = (window as any).__soundIntervals || [];
    intervals.forEach((interval: NodeJS.Timeout) => clearInterval(interval));
    (window as any).__soundIntervals = [];
    
    // Additional cleanup for any remaining audio elements
    const audioElements = document.querySelectorAll('audio');
    audioElements.forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
    });
    
    // Then proceed with job acceptance
    acceptJob();
    
    console.log('All emergency alert sounds stopped and job accepted');
  };

  const stopAllEmergencySounds = () => {
    console.log('Stopping all emergency sounds globally');
    emergencyAlertRef.current?.stopAllSounds();
    
    const intervals = (window as any).__soundIntervals || [];
    intervals.forEach((interval: NodeJS.Timeout) => clearInterval(interval));
    (window as any).__soundIntervals = [];
    
    const audioElements = document.querySelectorAll('audio');
    audioElements.forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
    });
  };

  return {
    handleTimeAction,
    handleBreakAction,
    handleAcceptJob,
    stopAllEmergencySounds,
  };
};