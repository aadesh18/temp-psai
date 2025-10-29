import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

export type TimeEntryType = 'clock_in' | 'clock_out' | 'break_start' | 'break_end' | 'lunch_start' | 'lunch_end';
export type WorkStatus = 'clocked_out' | 'working' | 'on_break' | 'lunch';

interface TimeEntry {
  id: string;
  vendor_tech_id: string;
  work_order_id?: string;
  entry_type: TimeEntryType;
  timestamp: string;
  location_lat?: number;
  location_lng?: number;
  notes?: string;
}

export const useVendorTimeTracking = () => {
  const { user } = useAuth();
  const [isClocked, setIsClocked] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<WorkStatus>('clocked_out');
  const [todayHours, setTodayHours] = useState(0);
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([]);
  const [loading, setLoading] = useState(false);

  // Get current location
  const getCurrentLocation = useCallback((): Promise<{ lat: number; lng: number } | null> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(null);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.warn('Location access denied:', error);
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 300000 }
      );
    });
  }, []);

  // Create time entry
  const createTimeEntry = useCallback(async (
    entryType: TimeEntryType,
    workOrderId?: string,
    notes?: string
  ) => {
    if (!user?.id) {
      throw new Error('User not authenticated');
    }

    setLoading(true);
    try {
      const location = await getCurrentLocation();
      
      const { data, error } = await supabase
        .from('vendor_time_entries')
        .insert({
          vendor_tech_id: user.id,
          work_order_id: workOrderId,
          entry_type: entryType,
          timestamp: new Date().toISOString(),
          location_lat: location?.lat,
          location_lng: location?.lng,
          notes
        })
        .select()
        .single();

      if (error) throw error;

      // Update local state
      setTimeEntries(prev => [...prev, data as TimeEntry]);
      
      // Update status based on entry type
      switch (entryType) {
        case 'clock_in':
          setIsClocked(true);
          setCurrentStatus('working');
          break;
        case 'clock_out':
          setIsClocked(false);
          setCurrentStatus('clocked_out');
          break;
        case 'break_start':
          setCurrentStatus('on_break');
          break;
        case 'break_end':
          setCurrentStatus('working');
          break;
        case 'lunch_start':
          setCurrentStatus('lunch');
          break;
        case 'lunch_end':
          setCurrentStatus('working');
          break;
      }

      return data;
    } catch (error) {
      console.error('Error creating time entry:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [user?.id, getCurrentLocation]);

  // Load today's time entries
  const loadTodayEntries = useCallback(async () => {
    if (!user?.id) return;

    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const { data, error } = await supabase
        .from('vendor_time_entries')
        .select('*')
        .eq('vendor_tech_id', user.id)
        .gte('timestamp', today.toISOString())
        .lt('timestamp', tomorrow.toISOString())
        .order('timestamp', { ascending: true });

      if (error) throw error;

      setTimeEntries((data || []) as TimeEntry[]);
      
      // Calculate current status and hours
      if (data && data.length > 0) {
        const lastEntry = data[data.length - 1];
        const clockInEntries = data.filter(e => e.entry_type === 'clock_in');
        const clockOutEntries = data.filter(e => e.entry_type === 'clock_out');
        
        // Determine current status
        if (clockInEntries.length > clockOutEntries.length) {
          setIsClocked(true);
          
          // Check for breaks/lunch
          const lastBreakStart = data.filter(e => e.entry_type === 'break_start').pop();
          const lastBreakEnd = data.filter(e => e.entry_type === 'break_end').pop();
          const lastLunchStart = data.filter(e => e.entry_type === 'lunch_start').pop();
          const lastLunchEnd = data.filter(e => e.entry_type === 'lunch_end').pop();
          
          if (lastLunchStart && (!lastLunchEnd || new Date(lastLunchStart.timestamp) > new Date(lastLunchEnd.timestamp))) {
            setCurrentStatus('lunch');
          } else if (lastBreakStart && (!lastBreakEnd || new Date(lastBreakStart.timestamp) > new Date(lastBreakEnd.timestamp))) {
            setCurrentStatus('on_break');
          } else {
            setCurrentStatus('working');
          }
        } else {
          setIsClocked(false);
          setCurrentStatus('clocked_out');
        }
        
        // Calculate total hours (simplified calculation)
        let totalMinutes = 0;
        let currentClockIn: Date | null = null;
        
        data.forEach(entry => {
          const entryTime = new Date(entry.timestamp);
          
          switch (entry.entry_type) {
            case 'clock_in':
              currentClockIn = entryTime;
              break;
            case 'clock_out':
              if (currentClockIn) {
                totalMinutes += (entryTime.getTime() - currentClockIn.getTime()) / (1000 * 60);
                currentClockIn = null;
              }
              break;
          }
        });
        
        // If still clocked in, add time until now
        if (currentClockIn && isClocked) {
          totalMinutes += (new Date().getTime() - currentClockIn.getTime()) / (1000 * 60);
        }
        
        setTodayHours(totalMinutes / 60);
      } else {
        setIsClocked(false);
        setCurrentStatus('clocked_out');
        setTodayHours(0);
      }
    } catch (error) {
      console.error('Error loading time entries:', error);
    }
  }, [user?.id, isClocked]);

  // Time tracking actions
  const clockIn = useCallback(() => createTimeEntry('clock_in'), [createTimeEntry]);
  const clockOut = useCallback(() => createTimeEntry('clock_out'), [createTimeEntry]);
  const startBreak = useCallback(() => createTimeEntry('break_start'), [createTimeEntry]);
  const endBreak = useCallback(() => createTimeEntry('break_end'), [createTimeEntry]);
  const startLunch = useCallback(() => createTimeEntry('lunch_start'), [createTimeEntry]);
  const endLunch = useCallback(() => createTimeEntry('lunch_end'), [createTimeEntry]);

  // Load data on mount and set up interval to update hours
  useEffect(() => {
    loadTodayEntries();
    
    // Refresh every minute to update hours
    const interval = setInterval(loadTodayEntries, 60000);
    return () => clearInterval(interval);
  }, [loadTodayEntries]);

  return {
    isClocked,
    currentStatus,
    todayHours,
    timeEntries,
    loading,
    clockIn,
    clockOut,
    startBreak,
    endBreak,
    startLunch,
    endLunch,
    refreshData: loadTodayEntries
  };
};