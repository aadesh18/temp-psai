import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Brain, CheckCircle, X } from 'lucide-react';
import AdvancedPatternDetection from '@/components/analytics/AdvancedPatternDetection';
import { Pattern, Insight } from '@/types/analytics-engine';
import { getSeverityColor, formatCurrency } from '@/utils/analytics-engine-utils';

interface InsightsTabProps {
  patterns: Pattern[];
  insights: Insight[];
  onRunDetection: () => void;
  onActOnInsight: (id: string) => void;
  onDismissInsight: (id: string) => void;
  isRunning: boolean;
}

const InsightsTab: React.FC<InsightsTabProps> = ({ 
  patterns, 
  insights, 
  onRunDetection, 
  onActOnInsight, 
  onDismissInsight, 
  isRunning 
}) => {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <AdvancedPatternDetection 
          patterns={patterns} 
          onRunDetection={onRunDetection}
          isRunning={isRunning}
        />
      </div>
      
      <div className="grid gap-4">
        {insights.map(insight => (
          <Card key={insight.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={getSeverityColor(insight.severity)}>
                      {insight.severity}
                    </Badge>
                    <Badge variant="outline" className="capitalize">
                      {insight.insight_type.replace('_', ' ')}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-muted-foreground">Priority:</span>
                      <span className="text-xs font-medium">{insight.priority_score}/10</span>
                    </div>
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">{insight.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{insight.description}</p>
                  
                  {insight.recommendations.length > 0 && (
                    <div className="mb-3">
                      <p className="text-sm font-medium text-foreground mb-1">Recommendations:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {insight.recommendations.map((rec, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-green-400">
                    {formatCurrency(insight.potential_savings)}
                  </p>
                  <p className="text-xs text-muted-foreground">potential savings</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Confidence:</span>
                  <Progress value={insight.confidence_level * 100} className="w-20" />
                  <span className="text-sm font-medium">{Math.round(insight.confidence_level * 100)}%</span>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onActOnInsight(insight.id)}
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Act On
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onDismissInsight(insight.id)}
                  >
                    <X className="h-4 w-4 mr-1" />
                    Dismiss
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {insights.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No AI insights available. Check back after running pattern detection.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default InsightsTab;