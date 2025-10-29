import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle, Brain, TrendingUp, DollarSign } from 'lucide-react';
import { PredictiveAlert, EquipmentHealth } from './types';

interface MetricsCardsProps {
  predictiveAlerts: PredictiveAlert[];
  equipmentHealth: EquipmentHealth[];
}

const MetricsCards: React.FC<MetricsCardsProps> = ({ predictiveAlerts, equipmentHealth }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <div>
              <div className="text-2xl font-bold">{predictiveAlerts.filter(a => a.severity === 'critical').length}</div>
              <div className="text-sm text-muted-foreground">Critical Alerts</div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-blue-600" />
            <div>
              <div className="text-2xl font-bold">{equipmentHealth.length}</div>
              <div className="text-sm text-muted-foreground">Equipment Monitored</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            <div>
              <div className="text-2xl font-bold">94%</div>
              <div className="text-sm text-muted-foreground">Prediction Accuracy</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-purple-600" />
            <div>
              <div className="text-2xl font-bold">67%</div>
              <div className="text-sm text-muted-foreground">Cost Reduction</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MetricsCards;