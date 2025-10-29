import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { EquipmentHealth } from './types';
import { getStatusColor } from './utils';

interface EquipmentHealthCardProps {
  equipment: EquipmentHealth;
}

const EquipmentHealthCard: React.FC<EquipmentHealthCardProps> = ({ equipment }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{equipment.name}</CardTitle>
        <div className="text-sm text-muted-foreground">{equipment.location}</div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Health Score</span>
            <span className={`font-bold ${getStatusColor(equipment.status)}`}>
              {equipment.healthScore}/100
            </span>
          </div>
          <Progress value={equipment.healthScore} className="h-2" />
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground">Last Maintenance</div>
            <div className="font-medium">{equipment.lastMaintenance}</div>
          </div>
          <div>
            <div className="text-muted-foreground">Next Predicted</div>
            <div className="font-medium">{equipment.nextPredictedMaintenance}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-muted-foreground">Utilization</div>
            <div className="font-medium">{equipment.utilizationRate}%</div>
          </div>
          <div>
            <div className="text-muted-foreground">Efficiency Trend</div>
            <div className={`font-medium ${equipment.efficiencyTrend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {equipment.efficiencyTrend >= 0 ? '+' : ''}{equipment.efficiencyTrend}%
            </div>
          </div>
        </div>

        <Badge variant={equipment.status === 'optimal' ? 'default' : equipment.status === 'critical' ? 'destructive' : 'secondary'}>
          {equipment.status.toUpperCase()}
        </Badge>
      </CardContent>
    </Card>
  );
};

export default EquipmentHealthCard;