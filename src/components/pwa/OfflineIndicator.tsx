import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { WifiOff, Wifi, RefreshCw, Clock } from 'lucide-react';
import { useOfflineSync } from '@/hooks/useOfflineSync';

interface OfflineIndicatorProps {
  className?: string;
}

const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ className }) => {
  const { isOnline, pendingSync, forceSyncAll } = useOfflineSync();

  if (isOnline && pendingSync === 0) return null;

  return (
    <Card className={`fixed top-4 right-4 z-40 bg-white shadow-lg border ${className}`}>
      <div className="p-3 flex items-center gap-3">
        <div className="flex items-center gap-2">
          {isOnline ? (
            <Wifi className="h-4 w-4 text-green-600" />
          ) : (
            <WifiOff className="h-4 w-4 text-red-600" />
          )}
          
          <div>
            <div className="flex items-center gap-2">
              <Badge 
                variant={isOnline ? "default" : "destructive"}
                className="text-xs"
              >
                {isOnline ? 'Online' : 'Offline'}
              </Badge>
              
              {pendingSync > 0 && (
                <Badge variant="outline" className="text-xs">
                  <Clock className="h-3 w-3 mr-1" />
                  {pendingSync} pending
                </Badge>
              )}
            </div>
            
            <p className="text-xs text-muted-foreground mt-1">
              {isOnline 
                ? pendingSync > 0 
                  ? 'Syncing data...' 
                  : 'All data synced'
                : 'Working offline'
              }
            </p>
          </div>
        </div>

        {isOnline && pendingSync > 0 && (
          <Button
            size="sm"
            variant="outline"
            onClick={forceSyncAll}
            className="text-xs"
          >
            <RefreshCw className="h-3 w-3 mr-1" />
            Sync Now
          </Button>
        )}
      </div>
    </Card>
  );
};

export default OfflineIndicator;