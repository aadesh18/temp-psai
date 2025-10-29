import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Eye } from 'lucide-react';
import { PatternAnomaly } from '@/types/pattern-detection';
import { getAnomalyColor } from '@/utils/pattern-analysis';

interface AnomalyDetectionProps {
  anomalies: PatternAnomaly[];
}

const AnomalyDetection: React.FC<AnomalyDetectionProps> = ({ anomalies }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          Anomaly Detection
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {anomalies.map((anomaly, index) => (
            <div key={index} className="p-4 bg-accent/20 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Badge className={getAnomalyColor(anomaly.severity)}>
                    {anomaly.severity} anomaly
                  </Badge>
                  <Badge variant="outline" className="capitalize">
                    {anomaly.type.replace('_', ' ')}
                  </Badge>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Anomaly Score</div>
                  <div className="font-semibold text-foreground">
                    {anomaly.anomaly_score.toFixed(2)}σ
                  </div>
                </div>
              </div>
              
              <div className="text-sm text-foreground mb-2">
                {anomaly.description}
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm mb-2">
                {anomaly.type === 'cost_anomaly' ? (
                  <>
                    <div>
                      <span className="text-muted-foreground">Expected: </span>
                      <span className="font-medium">${anomaly.expected_cost?.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Actual: </span>
                      <span className="font-medium">${anomaly.actual_cost?.toLocaleString()}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <span className="text-muted-foreground">Expected: </span>
                      <span className="font-medium">{anomaly.expected_frequency}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Actual: </span>
                      <span className="font-medium">{anomaly.actual_frequency}</span>
                    </div>
                  </>
                )}
              </div>
              
              <div className="text-sm bg-orange-500/10 p-2 rounded text-orange-400">
                🔍 {anomaly.recommendation}
              </div>
            </div>
          ))}
          
          {anomalies.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Eye className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No anomalies detected in current data</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AnomalyDetection;