import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { TrendingUp } from 'lucide-react';
import { SeasonalPrediction } from '@/types/pattern-detection';

interface PredictivePatternsProps {
  predictions: SeasonalPrediction[];
}

const PredictivePatterns: React.FC<PredictivePatternsProps> = ({ predictions }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Predictive Patterns
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          {predictions.map((prediction, index) => (
            <div key={index} className="p-4 bg-accent/20 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline">
                    {prediction.season}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {prediction.patterns_count} patterns analyzed
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Confidence</div>
                  <div className="font-semibold text-foreground">
                    {(prediction.confidence * 100).toFixed(0)}%
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm mb-2">
                <div>
                  <span className="text-muted-foreground">Predicted Occurrences: </span>
                  <span className="font-medium">{prediction.predicted_occurrences}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Predicted Cost: </span>
                  <span className="font-medium">${prediction.predicted_cost.toLocaleString()}</span>
                </div>
              </div>
              
              <Progress value={prediction.confidence * 100} className="mb-2" />
              
              <div className="text-sm text-muted-foreground">
                <span className="font-medium">Key Patterns: </span>
                {prediction.key_patterns.map((p: string) => p.replace('_', ' ')).join(', ')}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default PredictivePatterns;