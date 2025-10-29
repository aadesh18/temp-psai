import { useState } from 'react';
import { useMaintenanceTimeTracking } from '@/hooks/useMaintenanceTimeTracking';

export const useTimeActions = () => {
  const [showBreakModal, setShowBreakModal] = useState(false);
  
  const {
    isClocked,
    currentStatus,
    todayHours,
    weeklyHours,
    clockIn,
    clockOut,
    startBreak,
    endBreak,
    loading,
    companyConfig,
    aiAlerts,
    acknowledgeAlert,
    isOvertimeWeek,
    overtimeHours,
    hoursUntilOvertime
  } = useMaintenanceTimeTracking();

  const handleTimeAction = async (action: string) => {
    try {
      switch (action) {
        case 'clock_in':
          await clockIn();
          break;
        case 'clock_out':
          await clockOut();
          break;
        case 'break_end':
        case 'lunch_end':
          await endBreak();
          break;
      }
    } catch (error) {
      console.error('Time tracking error:', error);
    }
  };

  const handleBreakClick = () => {
    if (companyConfig) {
      setShowBreakModal(true);
    } else {
      startBreak('15_minute');
    }
  };

  const handleBreakTypeSelection = async (breakType: '15_minute' | '30_minute_lunch' | '60_minute_lunch') => {
    try {
      await startBreak(breakType);
      setShowBreakModal(false);
    } catch (error) {
      console.error('Break start error:', error);
    }
  };

  return {
    isClocked,
    currentStatus,
    todayHours,
    weeklyHours,
    loading,
    companyConfig,
    aiAlerts,
    acknowledgeAlert,
    isOvertimeWeek,
    overtimeHours,
    hoursUntilOvertime,
    showBreakModal,
    setShowBreakModal,
    handleTimeAction,
    handleBreakClick,
    handleBreakTypeSelection
  };
};
