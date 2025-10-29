import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, Zap, Clock } from 'lucide-react';
import { Pattern, Recommendations } from '@/types/analytics-engine';
import { getSeverityColor, formatCurrency } from '@/utils/analytics-engine-utils';

interface OverviewTabProps {
  patterns: Pattern[];
  recommendations: Recommendations;
}

const OverviewTab: React.FC<OverviewTabProps> = ({ patterns, recommendations }) => {
  const criticalPatterns = patterns
    .filter(p => p.risk_level === 'critical' || p.risk_level === 'high')
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Top Patterns */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Most Critical Patterns
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {criticalPatterns.map(pattern => (
              <div key={pattern.id} className="flex items-center justify-between p-3 bg-accent/50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge className={getSeverityColor(pattern.risk_level)}>
                      {pattern.risk_level}
                    </Badge>
                    <span className="font-medium text-foreground capitalize">
                      {pattern.pattern_type.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{pattern.pattern_description}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">{pattern.occurrence_count}x</p>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(pattern.total_cost)}
                  </p>
                </div>
              </div>
            ))}
            {criticalPatterns.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No critical patterns detected</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Action Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recommendations.immediate.length > 0 && (
              <div>
                <h4 className="font-semibold text-red-400 mb-2 flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Immediate Actions
                </h4>
                <ul className="space-y-1">
                  {recommendations.immediate.map((rec, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-red-400 mt-1">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {recommendations.shortTerm.length > 0 && (
              <div>
                <h4 className="font-semibold text-yellow-400 mb-2 flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Short-term Actions
                </h4>
                <ul className="space-y-1">
                  {recommendations.shortTerm.map((rec, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-yellow-400 mt-1">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {recommendations.longTerm.length > 0 && (
              <div>
                <h4 className="font-semibold text-green-400 mb-2 flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Long-term Strategy
                </h4>
                <ul className="space-y-1">
                  {recommendations.longTerm.map((rec, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-green-400 mt-1">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OverviewTab;