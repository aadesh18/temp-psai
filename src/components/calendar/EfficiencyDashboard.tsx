
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Clock, Users, DollarSign, Target } from 'lucide-react';
import { PerformanceMetrics } from '@/hooks/maintenance/usePerformanceMetrics';
import { AIInsight } from '@/hooks/maintenance/useAIInsights';

interface EfficiencyDashboardProps {
  score: number;
  metrics: PerformanceMetrics | null;
  insights: AIInsight[];
}

const EfficiencyDashboard: React.FC<EfficiencyDashboardProps> = ({
  score,
  metrics,
  insights
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-green-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreGradient = (score: number) => {
    if (score >= 85) return 'from-green-500 to-green-600';
    if (score >= 70) return 'from-yellow-500 to-yellow-600';
    return 'from-red-500 to-red-600';
  };

  const getTrendIcon = (value: number, threshold: number) => {
    return value >= threshold ? TrendingUp : TrendingDown;
  };

  const urgentInsights = insights.filter(i => i.priority === 'high');

  return (
    <Card className="bg-card/50 backdrop-blur-xl border border-red-500/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Target className="h-5 w-5 text-green-400" />
          Efficiency Dashboard
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Overall Efficiency Score */}
        <div className="text-center">
          <div className={`text-4xl font-bold mb-2 ${getScoreColor(score)}`}>
            {score}%
          </div>
          <div className="text-sm text-muted-foreground mb-3">Overall Efficiency</div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className={`bg-gradient-to-r ${getScoreGradient(score)} h-2 rounded-full transition-all duration-500`}
              style={{ width: `${score}%` }}
            />
          </div>
        </div>

        {/* Key Metrics */}
        {metrics && (
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-gray-700/30 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="h-4 w-4 text-blue-400" />
                <span className="text-xs text-muted-foreground">Response Time</span>
              </div>
              <div className="text-sm font-medium text-foreground">
                {metrics.averageResponseTime}
              </div>
            </div>

            <div className="p-3 bg-gray-700/30 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Users className="h-4 w-4 text-green-400" />
                <span className="text-xs text-muted-foreground">Team Utilization</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-foreground">
                  {Math.round(metrics.teamUtilization)}%
                </span>
                {getTrendIcon(metrics.teamUtilization, 80) === TrendingUp ? (
                  <TrendingUp className="h-3 w-3 text-green-400" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-400" />
                )}
              </div>
            </div>

            <div className="p-3 bg-gray-700/30 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <Target className="h-4 w-4 text-purple-400" />
                <span className="text-xs text-muted-foreground">Completion Rate</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-foreground">
                  {Math.round(metrics.completionRate)}%
                </span>
                {getTrendIcon(metrics.completionRate, 85) === TrendingUp ? (
                  <TrendingUp className="h-3 w-3 text-green-400" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-400" />
                )}
              </div>
            </div>

            <div className="p-3 bg-gray-700/30 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="h-4 w-4 text-yellow-400" />
                <span className="text-xs text-muted-foreground">Cost Efficiency</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium text-foreground">
                  {Math.round(metrics.costEfficiency)}%
                </span>
                {getTrendIcon(metrics.costEfficiency, 80) === TrendingUp ? (
                  <TrendingUp className="h-3 w-3 text-green-400" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-400" />
                )}
              </div>
            </div>
          </div>
        )}

        {/* Urgent Insights */}
        {urgentInsights.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-300">Urgent Actions</h4>
            {urgentInsights.slice(0, 3).map((insight, index) => (
              <div key={index} className="p-2 bg-red-500/10 rounded border border-red-500/20">
                <div className="flex items-start gap-2">
                  <Badge variant="destructive" className="text-xs">
                    {insight.type.toUpperCase()}
                  </Badge>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-foreground">{insight.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{insight.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Performance Trend */}
        <div className="pt-3 border-t border-gray-600/30">
          <div className="flex justify-between items-center text-xs">
            <span className="text-muted-foreground">Trend (7 days)</span>
            <div className="flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-green-400" />
              <span className="text-green-400">+12% improvement</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EfficiencyDashboard;
