import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Network } from 'lucide-react';
import { PatternCorrelation } from '@/types/pattern-detection';
import { getCorrelationColor } from '@/utils/pattern-analysis';

interface CorrelationAnalysisProps {
  correlations: PatternCorrelation[];
}

const CorrelationAnalysis: React.FC<CorrelationAnalysisProps> = ({ correlations }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Network className="h-5 w-5" />
          Pattern Correlations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {correlations.map((correlation, index) => (
            <div key={index} className="p-4 bg-accent/20 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Badge className={getCorrelationColor(correlation.strength)}>
                    {correlation.strength}
                  </Badge>
                  <span className="font-medium text-foreground">
                    {correlation.pattern1} ↔ {correlation.pattern2}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Correlation</div>
                  <div className="font-semibold text-foreground">
                    {(correlation.correlation * 100).toFixed(1)}%
                  </div>
                </div>
              </div>
              
              <Progress value={correlation.correlation * 100} className="mb-2" />
              
              <div className="text-sm text-muted-foreground mb-2">
                Co-occurrences: {correlation.co_occurrences}
              </div>
              
              <div className="text-sm bg-blue-500/10 p-2 rounded text-blue-400">
                💡 {correlation.insight}
              </div>
            </div>
          ))}
          
          {correlations.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Network className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No significant correlations detected</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CorrelationAnalysis;