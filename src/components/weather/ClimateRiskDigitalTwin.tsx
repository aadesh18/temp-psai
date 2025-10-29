import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  Thermometer, 
  CloudRain, 
  Waves, 
  Flame, 
  TreePine,
  AlertTriangle,
  TrendingUp,
  Calendar,
  MapPin,
  BarChart3
} from 'lucide-react';
import { noaaService, ClimateData } from '@/services/noaaService';

interface ClimateRiskDigitalTwinProps {
  propertyId: string;
  latitude: number;
  longitude: number;
  propertyName?: string;
}

const ClimateRiskDigitalTwin: React.FC<ClimateRiskDigitalTwinProps> = ({
  propertyId,
  latitude,
  longitude,
  propertyName
}) => {
  const [climateData, setClimateData] = useState<ClimateData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadClimateData = async () => {
      try {
        setError(null);
        const data = await noaaService.getClimateRiskAssessment(latitude, longitude);
        setClimateData(data);
      } catch (err) {
        console.error('Error loading climate data:', err);
        setError('Failed to load climate risk data');
      } finally {
        setLoading(false);
      }
    };

    loadClimateData();
  }, [latitude, longitude]);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'extreme': return 'text-red-600 bg-red-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'moderate': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRiskScore = (risk: string) => {
    switch (risk) {
      case 'extreme': return 90;
      case 'high': return 70;
      case 'moderate': return 50;
      case 'low': return 25;
      default: return 0;
    }
  };

  const formatTemperature = (temp: number) => {
    return `${Math.round(temp)}°F`;
  };

  const formatPrecipitation = (precip: number) => {
    return `${Math.round(precip)}" annually`;
  };

  if (loading) {
    return (
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-600" />
            Loading Climate Risk Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error || !climateData) {
    return (
      <Card className="bg-white/95 backdrop-blur-sm border-red-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Climate Risk Assessment Error
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{error || 'No climate data available'}</p>
          <Button variant="outline" className="mt-2" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-blue-600" />
            Climate Risk Digital Twin
          </CardTitle>
          {propertyName && (
            <p className="text-muted-foreground flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {propertyName} • {latitude.toFixed(4)}, {longitude.toFixed(4)}
            </p>
          )}
        </CardHeader>
      </Card>

      {/* Risk Summary Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Drought Risk */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <TreePine className="h-5 w-5 text-brown-600" />
              Drought Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Badge className={getRiskColor(climateData.projections.droughtRisk)}>
                {climateData.projections.droughtRisk.toUpperCase()}
              </Badge>
              <Progress 
                value={getRiskScore(climateData.projections.droughtRisk)} 
                className="h-2"
              />
              <div className="text-sm text-muted-foreground">
                Precipitation change: {climateData.projections.precipitationChange > 0 ? '+' : ''}
                {climateData.projections.precipitationChange}%
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Flood Risk */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Waves className="h-5 w-5 text-blue-600" />
              Flood Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Badge className={getRiskColor(climateData.projections.floodRisk)}>
                {climateData.projections.floodRisk.toUpperCase()}
              </Badge>
              <Progress 
                value={getRiskScore(climateData.projections.floodRisk)} 
                className="h-2"
              />
              {climateData.projections.seaLevelRise && (
                <div className="text-sm text-muted-foreground">
                  Sea level rise: +{climateData.projections.seaLevelRise}ft by 2100
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Wildfire Risk */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Flame className="h-5 w-5 text-orange-600" />
              Wildfire Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Badge className={getRiskColor(climateData.projections.wildfireRisk)}>
                {climateData.projections.wildfireRisk.toUpperCase()}
              </Badge>
              <Progress 
                value={getRiskScore(climateData.projections.wildfireRisk)} 
                className="h-2"
              />
              <div className="text-sm text-muted-foreground">
                Temperature increase: +{climateData.projections.temperatureIncrease}°F
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Historical vs Projected Climate */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Historical Climate */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-gray-600" />
              Historical Climate (1991-2020)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-red-500" />
                  <span className="text-sm">Average Temperature</span>
                </div>
                <span className="font-semibold">
                  {formatTemperature(climateData.historical.avgTemperature)}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <CloudRain className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">Average Precipitation</span>
                </div>
                <span className="font-semibold">
                  {formatPrecipitation(climateData.historical.avgPrecipitation)}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-orange-500" />
                  <span className="text-sm">Extreme Events/Year</span>
                </div>
                <span className="font-semibold">
                  {climateData.historical.extremeEvents}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Climate Projections */}
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-red-600" />
              Climate Projections (2050)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                <div className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-red-500" />
                  <span className="text-sm">Temperature Increase</span>
                </div>
                <span className="font-semibold text-red-600">
                  +{climateData.projections.temperatureIncrease}°F
                </span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2">
                  <CloudRain className="h-4 w-4 text-blue-500" />
                  <span className="text-sm">Precipitation Change</span>
                </div>
                <span className={`font-semibold ${climateData.projections.precipitationChange > 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                  {climateData.projections.precipitationChange > 0 ? '+' : ''}
                  {climateData.projections.precipitationChange}%
                </span>
              </div>
              
              {climateData.projections.seaLevelRise && (
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2">
                    <Waves className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Sea Level Rise</span>
                  </div>
                  <span className="font-semibold text-blue-600">
                    +{climateData.projections.seaLevelRise}ft
                  </span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Risk Mitigation Recommendations */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-600" />
            Risk Mitigation Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {climateData.projections.droughtRisk === 'high' || climateData.projections.droughtRisk === 'extreme' ? (
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <TreePine className="h-4 w-4 text-yellow-600" />
                  <span className="font-medium text-yellow-800">Drought Mitigation</span>
                </div>
                <p className="text-sm text-yellow-700">
                  Install water-efficient landscaping, drought-resistant plants, and water conservation systems.
                </p>
              </div>
            ) : null}
            
            {climateData.projections.floodRisk === 'high' || climateData.projections.floodRisk === 'extreme' ? (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Waves className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-blue-800">Flood Protection</span>
                </div>
                <p className="text-sm text-blue-700">
                  Implement flood barriers, improve drainage systems, and consider flood insurance coverage.
                </p>
              </div>
            ) : null}
            
            {climateData.projections.wildfireRisk === 'high' || climateData.projections.wildfireRisk === 'extreme' ? (
              <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="flex items-center gap-2 mb-1">
                  <Flame className="h-4 w-4 text-orange-600" />
                  <span className="font-medium text-orange-800">Wildfire Defense</span>
                </div>
                <p className="text-sm text-orange-700">
                  Create defensible space, use fire-resistant materials, and maintain vegetation clearance.
                </p>
              </div>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClimateRiskDigitalTwin;