import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Wrench, Brain } from 'lucide-react';
import { PredictiveAlert } from './types';
import { getSeverityColor } from './utils';

interface PredictiveAlertCardProps {
  alert: PredictiveAlert;
}

const PredictiveAlertCard: React.FC<PredictiveAlertCardProps> = ({ alert }) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-5 w-5" />
            {alert.equipmentName}
          </CardTitle>
          <Badge variant={getSeverityColor(alert.severity)}>
            {alert.severity.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <div className="text-sm text-muted-foreground">Predicted Failure</div>
            <div className="font-semibold">{alert.predictedFailureDate}</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">AI Confidence</div>
            <div className="flex items-center gap-2">
              <Progress value={alert.confidence} className="flex-1" />
              <span className="font-semibold">{alert.confidence}%</span>
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Potential Savings</div>
            <div className="font-semibold text-green-600">${alert.potentialSavings.toLocaleString()}</div>
          </div>
        </div>

        <div>
          <div className="text-sm font-medium mb-2">Recommended Action</div>
          <div className="text-sm bg-muted p-3 rounded">{alert.recommended_action}</div>
        </div>

        <div>
          <div className="text-sm font-medium mb-2">AI Reasoning</div>
          <ul className="space-y-1">
            {alert.aiReasoning.map((reason, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                <Brain className="h-3 w-3 mt-1 text-blue-600 flex-shrink-0" />
                {reason}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-2">
          <Button size="sm">Schedule Maintenance</Button>
          <Button variant="outline" size="sm">Get Quote</Button>
          <Button variant="ghost" size="sm">View Details</Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default PredictiveAlertCard;