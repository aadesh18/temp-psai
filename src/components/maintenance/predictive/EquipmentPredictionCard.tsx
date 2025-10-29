
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface Prediction {
  id: number;
  equipment: string;
  location: string;
  failureProbability: number;
  timeToFailure: string;
  estimatedCost: number;
  priority: string;
  factors: string[];
}

interface EquipmentPredictionCardProps {
  predictions: Prediction[];
}

const EquipmentPredictionCard: React.FC<EquipmentPredictionCardProps> = ({ predictions }) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <Card className="bg-gray-900/95 border-red-500/20 backdrop-blur-sm shadow-3d hover:shadow-3d-hover transition-all duration-300">
      <CardHeader>
        <CardTitle className="text-white">Equipment Health Predictions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {predictions.map((prediction) => (
          <div key={prediction.id} className="border border-red-500/20 rounded-lg p-4 bg-gray-800/50">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="font-semibold text-white">{prediction.equipment}</h4>
                <p className="text-sm text-gray-300">{prediction.location}</p>
              </div>
              <Badge className={`${getPriorityColor(prediction.priority)} text-white`}>
                {prediction.priority}
              </Badge>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-300">Failure Probability</span>
                <span className="font-medium text-white">{prediction.failureProbability}%</span>
              </div>
              <Progress value={prediction.failureProbability} className="h-2" />
              
              <div className="grid grid-cols-2 gap-4 text-sm mt-3">
                <div>
                  <span className="text-gray-300">Time to Failure:</span>
                  <p className="font-medium text-white">{prediction.timeToFailure}</p>
                </div>
                <div>
                  <span className="text-gray-300">Est. Cost:</span>
                  <p className="font-medium text-white">${prediction.estimatedCost.toLocaleString()}</p>
                </div>
              </div>
              
              <div className="mt-3">
                <p className="text-sm text-gray-300 mb-1">Risk Factors:</p>
                <div className="flex flex-wrap gap-1">
                  {prediction.factors.map((factor, index) => (
                    <Badge key={index} variant="outline" className="text-xs border-red-500/30 text-gray-300">
                      {factor}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <Button size="sm" className="w-full mt-3 bg-red-600 hover:bg-red-700">
                Schedule Preventive Maintenance
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default EquipmentPredictionCard;
