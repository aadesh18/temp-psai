import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Battery, Wifi } from 'lucide-react';
import { IoTSensor } from '@/types/iot-integration';
import { getSensorIcon, getStatusBadge, getTrendIcon } from '@/utils/iot-integration-utils';

interface SensorCardProps {
  sensor: IoTSensor;
}

const SensorCard: React.FC<SensorCardProps> = ({ sensor }) => {
  const SensorIcon = getSensorIcon(sensor.type);
  const isOutOfRange = sensor.value < sensor.thresholds.warning.min || 
                      sensor.value > sensor.thresholds.warning.max;

  return (
    <Card className={isOutOfRange ? 'border-yellow-200' : ''}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <SensorIcon className="h-5 w-5" />
            {sensor.name}
          </CardTitle>
          <Badge variant={getStatusBadge(sensor.status)}>
            {sensor.status.toUpperCase()}
          </Badge>
        </div>
        <div className="text-sm text-muted-foreground">{sensor.location}</div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Current Reading */}
        <div className="text-center">
          <div className="text-3xl font-bold flex items-center justify-center gap-2">
            {sensor.value}
            <span className="text-lg text-muted-foreground">{sensor.unit}</span>
            <span className="text-sm">{getTrendIcon(sensor.trend)}</span>
          </div>
          <div className="text-sm text-muted-foreground">Last updated: {sensor.lastUpdate}</div>
        </div>

        {/* Threshold Indicators */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Warning: {sensor.thresholds.warning.min}-{sensor.thresholds.warning.max}</span>
            <span>Critical: {sensor.thresholds.critical.min}-{sensor.thresholds.critical.max}</span>
          </div>
        </div>

        {/* Status Indicators */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Battery className="h-4 w-4" />
            <span>Battery: {sensor.batteryLevel}%</span>
          </div>
          <div className="flex items-center gap-2">
            <Wifi className="h-4 w-4" />
            <span>Signal: {sensor.signalStrength}%</span>
          </div>
        </div>

        {/* Battery Level Progress */}
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span>Battery Level</span>
            <span>{sensor.batteryLevel}%</span>
          </div>
          <Progress value={sensor.batteryLevel} className="h-2" />
        </div>

        {/* Action Button */}
        <Button size="sm" className="w-full" variant={sensor.status === 'critical' ? 'destructive' : 'outline'}>
          {sensor.status === 'critical' ? 'Emergency Response' : 'View Details'}
        </Button>
      </CardContent>
    </Card>
  );
};

export default SensorCard;