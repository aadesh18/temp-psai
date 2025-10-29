import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Cloud, 
  CloudRain, 
  Sun, 
  AlertTriangle, 
  Wind, 
  Thermometer, 
  Droplets,
  Eye,
  Navigation,
  Activity
} from 'lucide-react';
import { noaaService, NOAAAlert, WeatherData, WeatherStation } from '@/services/noaaService';

interface WeatherMapLayerProps {
  latitude: number;
  longitude: number;
  propertyId?: string;
  onWeatherUpdate?: (data: WeatherData) => void;
  onAlertsUpdate?: (alerts: NOAAAlert[]) => void;
}

const WeatherMapLayer: React.FC<WeatherMapLayerProps> = ({
  latitude,
  longitude,
  propertyId,
  onWeatherUpdate,
  onAlertsUpdate
}) => {
  const [alerts, setAlerts] = useState<NOAAAlert[]>([]);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [nearbyStations, setNearbyStations] = useState<WeatherStation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadWeatherData = async () => {
    try {
      setError(null);
      
      // Load weather alerts
      const alertsData = await noaaService.getActiveAlerts(latitude, longitude);
      setAlerts(alertsData);
      onAlertsUpdate?.(alertsData);

      // Load nearby weather stations
      const stations = await noaaService.getNearbyStations(latitude, longitude);
      setNearbyStations(stations);

      // Load current weather from the closest station
      if (stations.length > 0) {
        const closestStation = stations[0];
        const weather = await noaaService.getStationData(closestStation.id);
        if (weather) {
          setWeatherData(weather);
          onWeatherUpdate?.(weather);

          // Store weather data if property ID is provided
          if (propertyId) {
            await noaaService.storePropertyWeatherData(propertyId, weather, alertsData);
          }
        }
      }
    } catch (err) {
      console.error('Error loading weather data:', err);
      setError('Failed to load weather data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadWeatherData();
  };

  useEffect(() => {
    loadWeatherData();
    
    // Set up refresh interval (every 15 minutes)
    const interval = setInterval(loadWeatherData, 15 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, [latitude, longitude, propertyId]);

  const getAlertIcon = (type: NOAAAlert['type']) => {
    switch (type) {
      case 'tornado': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'hurricane': return <Wind className="h-4 w-4 text-purple-500" />;
      case 'flood': return <CloudRain className="h-4 w-4 text-blue-500" />;
      case 'wildfire': return <Activity className="h-4 w-4 text-orange-500" />;
      case 'winter_storm': return <Cloud className="h-4 w-4 text-gray-500" />;
      default: return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getAlertSeverityColor = (severity: NOAAAlert['severity']) => {
    switch (severity) {
      case 'extreme': return 'bg-red-600 text-white';
      case 'severe': return 'bg-red-500 text-white';
      case 'moderate': return 'bg-yellow-500 text-white';
      default: return 'bg-blue-500 text-white';
    }
  };

  const getWeatherIcon = (conditions: string) => {
    const conditionsLower = conditions.toLowerCase();
    if (conditionsLower.includes('rain') || conditionsLower.includes('shower')) {
      return <CloudRain className="h-6 w-6 text-blue-500" />;
    }
    if (conditionsLower.includes('cloud')) {
      return <Cloud className="h-6 w-6 text-gray-500" />;
    }
    return <Sun className="h-6 w-6 text-yellow-500" />;
  };

  if (loading) {
    return (
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="h-5 w-5 text-blue-600" />
            Loading Weather Data
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Active Weather Alerts */}
      {alerts.length > 0 && (
        <Card className="bg-white/95 backdrop-blur-sm border-red-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="h-5 w-5" />
              Active Weather Alerts ({alerts.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <Alert key={alert.id} className="border-l-4 border-red-500">
                  <div className="flex items-start gap-3">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold">{alert.title}</span>
                        <Badge className={getAlertSeverityColor(alert.severity)}>
                          {alert.severity}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {alert.urgency}
                        </Badge>
                      </div>
                      <AlertDescription className="text-sm text-muted-foreground">
                        {alert.description.substring(0, 200)}...
                      </AlertDescription>
                      <div className="text-xs text-muted-foreground mt-2">
                        Expires: {new Date(alert.expires).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </Alert>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Current Weather Conditions */}
      {weatherData && (
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                {getWeatherIcon(weatherData.conditions)}
                Current Weather
              </CardTitle>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleRefresh}
                disabled={refreshing}
              >
                {refreshing ? 'Updating...' : 'Refresh'}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-2">
                <Thermometer className="h-4 w-4 text-red-500" />
                <div>
                  <div className="text-sm text-muted-foreground">Temperature</div>
                  <div className="font-semibold">{Math.round(weatherData.temperature)}°F</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Droplets className="h-4 w-4 text-blue-500" />
                <div>
                  <div className="text-sm text-muted-foreground">Humidity</div>
                  <div className="font-semibold">{Math.round(weatherData.humidity)}%</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Wind className="h-4 w-4 text-gray-500" />
                <div>
                  <div className="text-sm text-muted-foreground">Wind</div>
                  <div className="font-semibold">{Math.round(weatherData.windSpeed)} mph</div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-green-500" />
                <div>
                  <div className="text-sm text-muted-foreground">Visibility</div>
                  <div className="font-semibold">{weatherData.visibility} mi</div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <div className="text-sm text-muted-foreground">Conditions</div>
              <div className="font-medium">{weatherData.conditions}</div>
              <div className="text-xs text-muted-foreground mt-1">
                Last updated: {new Date(weatherData.timestamp).toLocaleString()}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Nearby Weather Stations */}
      {nearbyStations.length > 0 && (
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Navigation className="h-5 w-5 text-green-600" />
              Nearby Weather Stations ({nearbyStations.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {nearbyStations.slice(0, 3).map((station) => (
                <div 
                  key={station.id} 
                  className="flex items-center justify-between p-2 rounded-lg border border-gray-200"
                >
                  <div>
                    <div className="font-medium text-sm">{station.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {station.county}, {station.state} • {station.elevation}ft elevation
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {Math.round(
                      Math.sqrt(
                        Math.pow(station.latitude - latitude, 2) + 
                        Math.pow(station.longitude - longitude, 2)
                      ) * 69
                    )} mi
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Error State */}
      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            {error}
            <Button variant="outline" size="sm" onClick={handleRefresh} className="ml-2">
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
};

export default WeatherMapLayer;