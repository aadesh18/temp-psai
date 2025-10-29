import { useState, useEffect } from 'react';

export type MaintenanceTabType = 'dashboard' | 'jobs' | 'inventory' | 'properties' | 'team' | 'settings';

export const useMaintenanceTeamState = () => {
  const [activeTab, setActiveTab] = useState<MaintenanceTabType>('dashboard');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return {
    activeTab,
    setActiveTab,
    currentTime
  };
};