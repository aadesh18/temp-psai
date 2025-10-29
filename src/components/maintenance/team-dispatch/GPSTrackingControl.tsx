
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  MapPin, 
  Navigation, 
  Power, 
  PowerOff, 
  AlertCircle,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { useGPSTracking } from './hooks/useGPSTracking';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';

interface GPSTrackingControlProps {
  teamMember: MaintenanceTeamMember;
  onLocationUpdate?: (location: GeolocationPosition) => void;
}

const GPSTrackingControl: React.FC<GPSTrackingControlProps> = ({ 
  teamMember, 
  onLocationUpdate 
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const {
    isSupported,
    isTracking,
    hasPermission,
    currentPosition,
    error,
    requestPermission,
    getCurrentPosition,
    startTracking,
    stopTracking
  } = useGPSTracking(teamMember.id);

  const handleStartTracking = async () => {
    setIsLoading(true);
    const success = await startTracking();
    setIsLoading(false);
    
    if (success && onLocationUpdate) {
      try {
        const position = await getCurrentPosition();
        onLocationUpdate(position);
      } catch (err) {
        console.error('Failed to get initial position:', err);
      }
    }
  };

  const handleStopTracking = () => {
    stopTracking();
  };

  const handleGetCurrentLocation = async () => {
    setIsLoading(true);
    try {
      const position = await getCurrentPosition();
      if (onLocationUpdate) {
        onLocationUpdate(position);
      }
    } catch (err) {
      console.error('Failed to get current position:', err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isSupported) {
    return (
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          GPS tracking is not supported by this device or browser.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Card className="bg-gray-900/95 border-red-500/30">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <MapPin className="h-5 w-5 text-blue-500" />
          GPS Tracking - {teamMember.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Status Display */}
        <div className="flex items-center justify-between">
          <span className="text-gray-300">Status:</span>
          <div className="flex items-center gap-2">
            {isTracking ? (
              <>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <Badge className="bg-green-500 text-white">Active</Badge>
              </>
            ) : (
              <>
                <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                <Badge variant="secondary" className="bg-gray-600 text-white">Inactive</Badge>
              </>
            )}
          </div>
        </div>

        {/* Permission Status */}
        <div className="flex items-center justify-between">
          <span className="text-gray-300">Permission:</span>
          <div className="flex items-center gap-2">
            {hasPermission ? (
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            ) : (
              <AlertCircle className="h-4 w-4 text-yellow-500" />
            )}
            <span className="text-sm text-gray-300">
              {hasPermission ? 'Granted' : 'Required'}
            </span>
          </div>
        </div>

        {/* Current Location Display */}
        {currentPosition && (
          <div className="bg-gray-800/50 rounded-lg p-3">
            <h4 className="text-sm font-semibold text-white mb-2">Current Location</h4>
            <div className="text-xs text-gray-300 space-y-1">
              <div>Lat: {currentPosition.coords.latitude.toFixed(6)}</div>
              <div>Lng: {currentPosition.coords.longitude.toFixed(6)}</div>
              <div>Accuracy: {currentPosition.coords.accuracy?.toFixed(0)}m</div>
              <div>Updated: {new Date(currentPosition.timestamp).toLocaleTimeString()}</div>
            </div>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-red-400">
              {error}
            </AlertDescription>
          </Alert>
        )}

        {/* Control Buttons */}
        <div className="space-y-2">
          {!hasPermission && (
            <Button 
              onClick={requestPermission}
              variant="outline" 
              size="sm" 
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Navigation className="h-4 w-4 mr-2" />
              )}
              Request Location Permission
            </Button>
          )}

          {hasPermission && (
            <>
              <Button
                onClick={handleGetCurrentLocation}
                variant="outline"
                size="sm"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <MapPin className="h-4 w-4 mr-2" />
                )}
                Get Current Location
              </Button>

              <Button
                onClick={isTracking ? handleStopTracking : handleStartTracking}
                variant={isTracking ? "destructive" : "default"}
                size="sm"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : isTracking ? (
                  <PowerOff className="h-4 w-4 mr-2" />
                ) : (
                  <Power className="h-4 w-4 mr-2" />
                )}
                {isTracking ? 'Stop Tracking' : 'Start Tracking'}
              </Button>
            </>
          )}
        </div>

        {/* Tracking Info */}
        {isTracking && (
          <div className="text-xs text-gray-400 text-center">
            Location is being updated automatically every 30 seconds
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default GPSTrackingControl;
