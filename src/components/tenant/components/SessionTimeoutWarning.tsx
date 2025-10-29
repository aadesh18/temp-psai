import React, { useEffect, useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Clock, AlertTriangle } from 'lucide-react';
import { differenceInMinutes, differenceInSeconds, addHours } from 'date-fns';

interface SessionTimeoutWarningProps {
  sessionCreatedAt: string;
  sessionDurationHours?: number;
}

const SessionTimeoutWarning: React.FC<SessionTimeoutWarningProps> = ({ 
  sessionCreatedAt,
  sessionDurationHours = 4
}) => {
  const [timeRemaining, setTimeRemaining] = useState<string>('');
  const [isWarning, setIsWarning] = useState(false);
  const [isCritical, setIsCritical] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const createdAt = new Date(sessionCreatedAt);
      const expiresAt = addHours(createdAt, sessionDurationHours);
      const now = new Date();
      
      const minutesRemaining = differenceInMinutes(expiresAt, now);
      const secondsRemaining = differenceInSeconds(expiresAt, now) % 60;

      if (minutesRemaining <= 0) {
        setTimeRemaining('Expired');
        setIsCritical(true);
        return;
      }

      // Show warning when 30 minutes or less remaining
      setIsWarning(minutesRemaining <= 30);
      
      // Show critical when 10 minutes or less remaining
      setIsCritical(minutesRemaining <= 10);

      if (minutesRemaining < 60) {
        setTimeRemaining(`${minutesRemaining}m ${secondsRemaining}s`);
      } else {
        const hours = Math.floor(minutesRemaining / 60);
        const mins = minutesRemaining % 60;
        setTimeRemaining(`${hours}h ${mins}m`);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [sessionCreatedAt, sessionDurationHours]);

  if (!isWarning) {
    return null;
  }

  return (
    <Alert 
      variant={isCritical ? "destructive" : "default"}
      className={isCritical ? "border-red-500 bg-red-50 dark:bg-red-950" : "border-amber-500 bg-amber-50 dark:bg-amber-950"}
    >
      <div className="flex items-center gap-2">
        {isCritical ? (
          <AlertTriangle className="h-4 w-4 text-red-600" />
        ) : (
          <Clock className="h-4 w-4 text-amber-600" />
        )}
        <AlertDescription className={isCritical ? "text-red-900 dark:text-red-100" : "text-amber-900 dark:text-amber-100"}>
          <span className="font-medium">
            {isCritical ? 'Session Expiring Soon!' : 'Session Timeout Warning'}
          </span>
          {' '}
          <span className="font-mono font-bold">{timeRemaining}</span> remaining
        </AlertDescription>
      </div>
    </Alert>
  );
};

export default SessionTimeoutWarning;
