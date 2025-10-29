import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { BarChart3, AlertTriangle, DollarSign, Eye } from 'lucide-react';
import { AnalyticsMetrics } from '@/types/analytics-engine';
import { getTrendIcon, getTrendColor, formatCurrency } from '@/utils/analytics-engine-utils';

interface MetricsCardsProps {
  metrics: AnalyticsMetrics;
}

const MetricsCards: React.FC<MetricsCardsProps> = ({ metrics }) => {
  const TrendIcon = getTrendIcon(metrics.trendDirection);
  const trendColor = getTrendColor(metrics.trendDirection);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Patterns</p>
              <p className="text-2xl font-bold text-foreground">{metrics.totalPatterns}</p>
            </div>
            <BarChart3 className="h-8 w-8 text-blue-400" />
          </div>
          <div className="flex items-center gap-1 mt-2">
            <TrendIcon className={`h-4 w-4 ${trendColor}`} />
            <span className="text-xs text-muted-foreground capitalize">
              {metrics.trendDirection}
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-red-500/10 to-red-600/10 border-red-500/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Critical Issues</p>
              <p className="text-2xl font-bold text-foreground">{metrics.criticalPatterns}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-400" />
          </div>
          <div className="mt-2">
            <span className="text-xs text-muted-foreground">
              Requiring immediate attention
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Potential Savings</p>
              <p className="text-2xl font-bold text-foreground">
                {formatCurrency(metrics.potentialSavings)}
              </p>
            </div>
            <DollarSign className="h-8 w-8 text-green-400" />
          </div>
          <div className="mt-2">
            <span className="text-xs text-muted-foreground">
              From pattern interventions
            </span>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Vendor Issues</p>
              <p className="text-2xl font-bold text-foreground">{metrics.vendorPerformanceIssues}</p>
            </div>
            <Eye className="h-8 w-8 text-purple-400" />
          </div>
          <div className="mt-2">
            <span className="text-xs text-muted-foreground">
              Performance concerns
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MetricsCards;