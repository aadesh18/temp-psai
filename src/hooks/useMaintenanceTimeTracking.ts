import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

export type TimeEntryType = 'clock_in' | 'clock_out' | 'break_start' | 'break_end' | 'lunch_start' | 'lunch_end';
export type BreakType = '15_minute' | '30_minute_lunch' | '60_minute_lunch';
export type WorkStatus = 'clocked_out' | 'working' | 'on_break' | 'lunch';

interface MaintenanceTimeEntry {
  id: string;
  maintenance_team_member_id: string;
  maintenance_request_id?: string;
  entry_type: TimeEntryType;
  timestamp: string;
  location_lat?: number;
  location_lng?: number;
  notes?: string;
  break_type?: BreakType;
  break_duration_minutes?: number;
  weekly_hours_total?: number;
  is_overtime?: boolean;
  shift_date?: string;
}

interface CompanyConfig {
  id: string;
  company_name: string;
  break_15_minutes_enabled: boolean;
  lunch_30_minutes_enabled: boolean;
  lunch_60_minutes_enabled: boolean;
  standard_work_hours_per_week: number;
  overtime_warning_hours: number;
  max_shift_hours: number;
  break_reminder_interval_minutes: number;
  lunch_reminder_interval_minutes: number;
  auto_clock_out_enabled: boolean;
  auto_clock_out_time: string;
}

interface AIAlert {
  id: string;
  alert_type: string;
  alert_message: string;
  severity: string;
  is_acknowledged: boolean;
  created_at: string;
  metadata: any;
}

interface OvertimeData {
  week_start_date: string;
  regular_hours: number;
  overtime_hours: number;
  total_hours: number;
  is_approved: boolean;
}

export const useMaintenanceTimeTracking = () => {
  const { user } = useAuth();
  const [isClocked, setIsClocked] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<WorkStatus>('clocked_out');
  const [todayHours, setTodayHours] = useState(0);
  const [weeklyHours, setWeeklyHours] = useState(0);
  const [timeEntries, setTimeEntries] = useState<MaintenanceTimeEntry[]>([]);
  const [companyConfig, setCompanyConfig] = useState<CompanyConfig | null>(null);
  const [aiAlerts, setAiAlerts] = useState<AIAlert[]>([]);
  const [overtimeData, setOvertimeData] = useState<OvertimeData | null>(null);
  const [loading, setLoading] = useState(false);
  const [showBreakModal, setShowBreakModal] = useState(false);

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

  // Load company configuration (mock for now)
  const loadCompanyConfig = useCallback(async () => {
    try {
      // Mock company config for maintenance team
      const mockConfig: CompanyConfig = {
        id: 'maintenance-config-1',
        company_name: 'PropertyShield Maintenance',
        break_15_minutes_enabled: true,
        lunch_30_minutes_enabled: true,
        lunch_60_minutes_enabled: true,
        standard_work_hours_per_week: 40,
        overtime_warning_hours: 35,
        max_shift_hours: 12,
        break_reminder_interval_minutes: 240,
        lunch_reminder_interval_minutes: 360,
        auto_clock_out_enabled: false,
        auto_clock_out_time: '18:00'
      };
      setCompanyConfig(mockConfig);
    } catch (error) {
      console.error('Error loading company config:', error);
    }
  }, []);

  // Load AI alerts (mock for now)
  const loadAIAlerts = useCallback(async () => {
    if (!user?.id) return;
    try {
      // Mock AI alerts
      setAiAlerts([]);
    } catch (error) {
      console.error('Error loading AI alerts:', error);
    }
  }, [user?.id]);

  // Load overtime data
  const loadOvertimeData = useCallback(async () => {
    if (!user?.id) return;
    try {
      const mockOvertimeData: OvertimeData = {
        week_start_date: new Date().toISOString().split('T')[0],
        regular_hours: weeklyHours > 40 ? 40 : weeklyHours,
        overtime_hours: weeklyHours > 40 ? weeklyHours - 40 : 0,
        total_hours: weeklyHours,
        is_approved: false
      };
      setOvertimeData(mockOvertimeData);
    } catch (error) {
      console.error('Error loading overtime data:', error);
    }
  }, [user?.id, weeklyHours]);

  // Create time entry with enhanced features (using localStorage like vendor app)
  const createTimeEntry = useCallback(async (
    entryType: TimeEntryType,
    maintenanceRequestId?: string,
    notes?: string,
    breakType?: BreakType
  ) => {
    if (!user?.id) {
      throw new Error('User not authenticated');
    }

    setLoading(true);
    try {
      const location = await getCurrentLocation();
      
      // Calculate break duration
      let breakDuration = 0;
      if (breakType) {
        switch (breakType) {
          case '15_minute':
            breakDuration = 15;
            break;
          case '30_minute_lunch':
            breakDuration = 30;
            break;
          case '60_minute_lunch':
            breakDuration = 60;
            break;
        }
      }

      // For demo purposes, we'll create a simple in-memory tracking
      // like the vendor app to ensure identical functionality
      const newEntry: MaintenanceTimeEntry = {
        id: crypto.randomUUID(),
        maintenance_team_member_id: user.id,
        maintenance_request_id: maintenanceRequestId,
        entry_type: entryType,
        timestamp: new Date().toISOString(),
        location_lat: location?.lat,
        location_lng: location?.lng,
        notes,
        break_type: breakType,
        break_duration_minutes: breakDuration,
        shift_date: new Date().toISOString().split('T')[0]
      };

      // Store in localStorage for demo persistence (same as vendor app)
      const existingEntries = JSON.parse(localStorage.getItem('maintenance_time_entries') || '[]');
      const updatedEntries = [...existingEntries, newEntry];
      localStorage.setItem('maintenance_time_entries', JSON.stringify(updatedEntries));

      console.log('Maintenance time entry created:', newEntry);

      // Update local state
      setTimeEntries(prev => [...prev, newEntry]);
      
      // Update status based on entry type (exact same logic as vendor app)
      switch (entryType) {
        case 'clock_in':
          setIsClocked(true);
          setCurrentStatus('working');
          toast.success('Clocked in successfully!');
          break;
        case 'clock_out':
          setIsClocked(false);
          setCurrentStatus('clocked_out');
          toast.success('Clocked out successfully!');
          break;
        case 'break_start':
          setCurrentStatus('on_break');
          toast.success(`Started ${breakType?.replace('_', ' ')} break`);
          break;
        case 'break_end':
          setCurrentStatus('working');
          toast.success('Break ended, back to work!');
          break;
        case 'lunch_start':
          setCurrentStatus('lunch');
          toast.success(`Started ${breakType?.replace('_', ' ')} lunch`);
          break;
        case 'lunch_end':
          setCurrentStatus('working');
          toast.success('Lunch ended, back to work!');
          break;
      }

      // Reload time entries and overtime data after entry
      setTimeout(() => {
        loadTodayEntries();
        loadOvertimeData();
      }, 100);

      return newEntry;
    } catch (error) {
      console.error('Error creating time entry:', error);
      toast.error('Failed to update time entry');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [user?.id, getCurrentLocation, loadOvertimeData]);

  // Load today's time entries with enhanced calculation (exact same as vendor app)
  const loadTodayEntries = useCallback(async () => {
    if (!user?.id) return;

    try {
      // Load from localStorage for demo (same as vendor app)
      const storedEntries = JSON.parse(localStorage.getItem('maintenance_time_entries') || '[]');
      const today = new Date().toISOString().split('T')[0];
      
      // Filter today's entries
      const todayEntries = storedEntries.filter((entry: MaintenanceTimeEntry) => 
        entry.shift_date === today && entry.maintenance_team_member_id === user.id
      );

      setTimeEntries(todayEntries);
      
      // Calculate current status and hours (exact same logic as vendor app)
      if (todayEntries && todayEntries.length > 0) {
        const clockInEntries = todayEntries.filter((e: MaintenanceTimeEntry) => e.entry_type === 'clock_in');
        const clockOutEntries = todayEntries.filter((e: MaintenanceTimeEntry) => e.entry_type === 'clock_out');
        
        // Determine current status - track locally to avoid state timing issues
        const isClockedIn = clockInEntries.length > clockOutEntries.length;
        
        if (isClockedIn) {
          setIsClocked(true);
          
          // Check for breaks/lunch
          const lastBreakStart = todayEntries.filter((e: MaintenanceTimeEntry) => e.entry_type === 'break_start').pop();
          const lastBreakEnd = todayEntries.filter((e: MaintenanceTimeEntry) => e.entry_type === 'break_end').pop();
          const lastLunchStart = todayEntries.filter((e: MaintenanceTimeEntry) => e.entry_type === 'lunch_start').pop();
          const lastLunchEnd = todayEntries.filter((e: MaintenanceTimeEntry) => e.entry_type === 'lunch_end').pop();
          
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
        
        // Calculate total hours with break deductions (exact same logic as vendor app)
        let totalMinutes = 0;
        let currentClockIn: Date | null = null;
        let breakStartTime: Date | null = null;
        
        todayEntries.forEach((entry: MaintenanceTimeEntry) => {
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
            case 'break_start':
            case 'lunch_start':
              breakStartTime = entryTime;
              break;
            case 'break_end':
            case 'lunch_end':
              if (breakStartTime) {
                // Deduct break time from total
                const breakMinutes = (entryTime.getTime() - breakStartTime.getTime()) / (1000 * 60);
                totalMinutes -= breakMinutes;
                breakStartTime = null;
              }
              break;
          }
        });
        
        // If still clocked in, add time until now (minus any active break)
        if (currentClockIn && isClockedIn) {
          let workingMinutes = (new Date().getTime() - currentClockIn.getTime()) / (1000 * 60);
          
          // If on break/lunch, subtract that time
          if (breakStartTime) {
            const breakMinutes = (new Date().getTime() - breakStartTime.getTime()) / (1000 * 60);
            workingMinutes -= breakMinutes;
          }
          
          totalMinutes += workingMinutes;
        }
        
        setTodayHours(Math.max(0, totalMinutes / 60));
        
        // Calculate weekly hours (simplified)
        const thisWeekEntries = storedEntries.filter((entry: MaintenanceTimeEntry) => {
          const entryWeek = new Date(entry.timestamp);
          const currentWeek = new Date();
          const weekStart = new Date(currentWeek.setDate(currentWeek.getDate() - currentWeek.getDay()));
          return new Date(entry.timestamp) >= weekStart && entry.maintenance_team_member_id === user.id;
        });
        
        // Calculate weekly total hours
        let weeklyTotalMinutes = 0;
        let weeklyClockIn: Date | null = null;
        
        thisWeekEntries.forEach((entry: MaintenanceTimeEntry) => {
          const entryTime = new Date(entry.timestamp);
          switch (entry.entry_type) {
            case 'clock_in':
              weeklyClockIn = entryTime;
              break;
            case 'clock_out':
              if (weeklyClockIn) {
                weeklyTotalMinutes += (entryTime.getTime() - weeklyClockIn.getTime()) / (1000 * 60);
                weeklyClockIn = null;
              }
              break;
          }
        });
        
        setWeeklyHours(Math.max(0, weeklyTotalMinutes / 60));
      } else {
        setIsClocked(false);
        setCurrentStatus('clocked_out');
        setTodayHours(0);
        setWeeklyHours(0);
      }
    } catch (error) {
      console.error('Error loading time entries:', error);
    }
  }, [user?.id, isClocked]);

  // Acknowledge AI alert
  const acknowledgeAlert = useCallback(async (alertId: string) => {
    try {
      setAiAlerts(prev => prev.filter(alert => alert.id !== alertId));
      toast.success('Alert acknowledged');
    } catch (error) {
      console.error('Error acknowledging alert:', error);
      toast.error('Failed to acknowledge alert');
    }
  }, []);

  // Enhanced time tracking actions (exact same as vendor app)
  const clockIn = useCallback(() => createTimeEntry('clock_in'), [createTimeEntry]);
  const clockOut = useCallback(() => createTimeEntry('clock_out'), [createTimeEntry]);
  
  const startBreak = useCallback((breakType: BreakType) => {
    if (breakType === '15_minute') {
      return createTimeEntry('break_start', undefined, undefined, breakType);
    } else {
      return createTimeEntry('lunch_start', undefined, undefined, breakType);
    }
  }, [createTimeEntry]);
  
  const endBreak = useCallback(() => {
    const lastEntry = timeEntries[timeEntries.length - 1];
    if (lastEntry?.entry_type === 'break_start') {
      return createTimeEntry('break_end');
    } else {
      return createTimeEntry('lunch_end');
    }
  }, [createTimeEntry, timeEntries]);

  // Check for overtime warnings (exact same as vendor app)
  useEffect(() => {
    if (companyConfig && weeklyHours >= companyConfig.overtime_warning_hours) {
      const hoursUntilOvertime = companyConfig.standard_work_hours_per_week - weeklyHours;
      if (hoursUntilOvertime <= 5 && hoursUntilOvertime > 0) {
        toast.warning(`Approaching overtime: ${hoursUntilOvertime.toFixed(1)} hours remaining this week`);
      } else if (hoursUntilOvertime <= 0) {
        toast.error(`Overtime: ${Math.abs(hoursUntilOvertime).toFixed(1)} hours over 40 this week`);
      }
    }
  }, [weeklyHours, companyConfig]);

  // Load data on mount and set up intervals (exact same as vendor app)
  useEffect(() => {
    loadCompanyConfig();
    loadTodayEntries();
    loadAIAlerts();
    loadOvertimeData();
    
    // Refresh every minute
    const interval = setInterval(() => {
      loadTodayEntries();
      loadAIAlerts();
    }, 60000);
    
    return () => clearInterval(interval);
  }, [loadCompanyConfig, loadTodayEntries, loadAIAlerts, loadOvertimeData]);

  return {
    // Basic time tracking
    isClocked,
    currentStatus,
    todayHours,
    weeklyHours,
    timeEntries,
    loading,
    
    // Enhanced features
    companyConfig,
    aiAlerts,
    overtimeData,
    showBreakModal,
    setShowBreakModal,
    
    // Actions
    clockIn,
    clockOut,
    startBreak,
    endBreak,
    acknowledgeAlert,
    refreshData: loadTodayEntries,
    
    // Computed properties
    isOvertimeWeek: weeklyHours > (companyConfig?.standard_work_hours_per_week ?? 40),
    hoursUntilOvertime: Math.max(0, (companyConfig?.standard_work_hours_per_week ?? 40) - weeklyHours),
    overtimeHours: Math.max(0, weeklyHours - (companyConfig?.standard_work_hours_per_week ?? 40))
  };
};