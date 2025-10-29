import { useState, useEffect, useCallback } from 'react';

export interface JobTimer {
  startTime: Date;
  elapsedSeconds: number;
  isRunning: boolean;
  pausedTime: number;
  categoryTimes: Record<string, number>;
}

export const useJobTimer = () => {
  const [jobTimer, setJobTimer] = useState<JobTimer>({
    startTime: new Date(),
    elapsedSeconds: 0,
    isRunning: true,
    pausedTime: 0,
    categoryTimes: { safety: 0, quality: 0, documentation: 0, cleanup: 0 }
  });
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [breakStartTime, setBreakStartTime] = useState<Date | null>(null);

  // Timer management
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (jobTimer.isRunning && !isOnBreak) {
      interval = setInterval(() => {
        setJobTimer(prev => ({
          ...prev,
          elapsedSeconds: prev.elapsedSeconds + 1
        }));
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [jobTimer.isRunning, isOnBreak]);

  // Break management
  const startBreak = useCallback(() => {
    setIsOnBreak(true);
    setBreakStartTime(new Date());
    setJobTimer(prev => ({ ...prev, isRunning: false }));
  }, []);

  const endBreak = useCallback(() => {
    if (breakStartTime) {
      const breakDuration = Math.floor((new Date().getTime() - breakStartTime.getTime()) / 1000);
      setJobTimer(prev => ({
        ...prev,
        pausedTime: prev.pausedTime + breakDuration,
        isRunning: true
      }));
    }
    setIsOnBreak(false);
    setBreakStartTime(null);
  }, [breakStartTime]);

  // Pause/Resume timer
  const pauseTimer = useCallback(() => {
    setJobTimer(prev => ({ ...prev, isRunning: false }));
  }, []);

  const resumeTimer = useCallback(() => {
    setJobTimer(prev => ({ ...prev, isRunning: true }));
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return {
    jobTimer,
    isOnBreak,
    formatTime,
    startBreak,
    endBreak,
    pauseTimer,
    resumeTimer
  };
};