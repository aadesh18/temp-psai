import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';
import { IoTSensor } from '@/types/iot-integration';

interface CriticalAlertsBannerProps {
  criticalSensors: IoTSensor[];
}

const CriticalAlertsBanner: React.FC<CriticalAlertsBannerProps> = ({ criticalSensors }) => {
  if (criticalSensors.length === 0) return null;

  return (
    <Card className="border-red-200 bg-red-50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-red-900">
          <AlertTriangle className="h-5 w-5" />
          Critical Alerts Detected
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {criticalSensors.map(sensor => (
            <div key={sensor.id} className="flex items-center justify-between p-2 bg-red-100 rounded">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <span className="font-medium text-red-900">{sensor.name}</span>
                <Badge variant="destructive">CRITICAL</Badge>
              </div>
              <Button size="sm" variant="destructive">Respond</Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default CriticalAlertsBanner;