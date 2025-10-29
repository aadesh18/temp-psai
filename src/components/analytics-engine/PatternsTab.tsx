import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Search } from 'lucide-react';
import { Pattern } from '@/types/analytics-engine';
import { getSeverityColor, formatCurrency, formatDate } from '@/utils/analytics-engine-utils';

interface PatternsTabProps {
  patterns: Pattern[];
}

const PatternsTab: React.FC<PatternsTabProps> = ({ patterns }) => {
  if (patterns.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No patterns detected yet. Run pattern detection to analyze your data.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {patterns.map(pattern => (
        <Card key={pattern.id} className="hover:shadow-lg transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={getSeverityColor(pattern.risk_level)}>
                    {pattern.risk_level}
                  </Badge>
                  <Badge variant="outline" className="capitalize">
                    {pattern.pattern_type.replace('_', ' ')}
                  </Badge>
                  <Badge variant="secondary">
                    {pattern.status}
                  </Badge>
                </div>
                <h4 className="font-semibold text-foreground mb-1">{pattern.pattern_description}</h4>
                <p className="text-sm text-muted-foreground">
                  First detected: {formatDate(pattern.first_detected)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-foreground">{pattern.occurrence_count}</p>
                <p className="text-sm text-muted-foreground">occurrences</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <p className="text-sm text-muted-foreground">Total Cost</p>
                <p className="font-semibold text-foreground">{formatCurrency(pattern.total_cost)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Average Cost</p>
                <p className="font-semibold text-foreground">{formatCurrency(pattern.average_cost)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Confidence</p>
                <div className="flex items-center gap-2">
                  <Progress value={pattern.confidence_score * 100} className="flex-1" />
                  <span className="text-sm font-medium">{Math.round(pattern.confidence_score * 100)}%</span>
                </div>
              </div>
            </div>

            {pattern.intervention_recommended && (
              <div className="bg-accent/50 p-3 rounded-lg">
                <p className="text-sm font-medium text-foreground mb-1">Recommended Intervention:</p>
                <p className="text-sm text-muted-foreground">{pattern.intervention_recommended}</p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default PatternsTab;