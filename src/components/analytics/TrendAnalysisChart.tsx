import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';
import { LossPattern } from '@/types/analytics';
import { TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface TrendAnalysisChartProps {
  patterns: LossPattern[];
  timeRange?: '7d' | '30d' | '90d' | '1y';
}

const TrendAnalysisChart: React.FC<TrendAnalysisChartProps> = ({ patterns, timeRange = '30d' }) => {
  // Process patterns into time series data
  const processTimeSeriesData = () => {
    const now = new Date();
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : timeRange === '90d' ? 90 : 365;
    const startDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
    
    const dailyData = [];
    for (let i = 0; i < days; i++) {
      const date = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayPatterns = patterns.filter(pattern => {
        const patternDate = new Date(pattern.last_occurrence).toISOString().split('T')[0];
        return patternDate === dateStr;
      });
      
      dailyData.push({
        date: dateStr,
        displayDate: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        patterns: dayPatterns.length,
        cost: dayPatterns.reduce((sum, p) => sum + p.total_cost, 0),
        criticalPatterns: dayPatterns.filter(p => p.risk_level === 'critical').length,
        highPatterns: dayPatterns.filter(p => p.risk_level === 'high').length,
        mediumPatterns: dayPatterns.filter(p => p.risk_level === 'medium').length,
        lowPatterns: dayPatterns.filter(p => p.risk_level === 'low').length,
      });
    }
    
    return dailyData;
  };

  // Process pattern type trends
  const processPatternTypeTrends = () => {
    const typeData = patterns.reduce((acc, pattern) => {
      if (!acc[pattern.pattern_type]) {
        acc[pattern.pattern_type] = {
          name: pattern.pattern_type.replace('_', ' '),
          count: 0,
          cost: 0,
          avgSeverity: 0,
          totalSeverity: 0,
        };
      }
      
      acc[pattern.pattern_type].count += pattern.occurrence_count;
      acc[pattern.pattern_type].cost += pattern.total_cost;
      acc[pattern.pattern_type].totalSeverity += pattern.severity_score;
      acc[pattern.pattern_type].avgSeverity = acc[pattern.pattern_type].totalSeverity / acc[pattern.pattern_type].count;
      
      return acc;
    }, {} as Record<string, any>);
    
    return Object.values(typeData).sort((a: any, b: any) => b.cost - a.cost);
  };

  // Calculate trend direction
  const calculateTrend = (data: any[]) => {
    if (data.length < 2) return 'stable';
    
    const recent = data.slice(-7).reduce((sum, d) => sum + d.patterns, 0);
    const previous = data.slice(-14, -7).reduce((sum, d) => sum + d.patterns, 0);
    
    if (recent > previous * 1.1) return 'increasing';
    if (recent < previous * 0.9) return 'decreasing';
    return 'stable';
  };

  const timeSeriesData = processTimeSeriesData();
  const patternTypeData = processPatternTypeTrends();
  const trend = calculateTrend(timeSeriesData);

  const getTrendIcon = () => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="h-4 w-4 text-red-400" />;
      case 'decreasing': return <TrendingDown className="h-4 w-4 text-green-400" />;
      default: return <Calendar className="h-4 w-4 text-blue-400" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'increasing': return 'text-red-400';
      case 'decreasing': return 'text-green-400';
      default: return 'text-blue-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Trend Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Pattern Trends ({timeRange})
            </div>
            <div className="flex items-center gap-2">
              {getTrendIcon()}
              <span className={`text-sm font-medium capitalize ${getTrendColor()}`}>
                {trend}
              </span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="displayDate" 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
                          <p className="font-medium text-foreground">{label}</p>
                          <div className="space-y-1 text-sm">
                            <p className="text-red-400">Critical: {payload[0]?.payload?.criticalPatterns || 0}</p>
                            <p className="text-orange-400">High: {payload[0]?.payload?.highPatterns || 0}</p>
                            <p className="text-yellow-400">Medium: {payload[0]?.payload?.mediumPatterns || 0}</p>
                            <p className="text-green-400">Low: {payload[0]?.payload?.lowPatterns || 0}</p>
                            <p className="text-blue-400">Cost: ${payload[0]?.payload?.cost?.toLocaleString() || 0}</p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="criticalPatterns"
                  stackId="1"
                  stroke="#ef4444"
                  fill="#ef4444"
                  fillOpacity={0.8}
                />
                <Area
                  type="monotone"
                  dataKey="highPatterns"
                  stackId="1"
                  stroke="#f97316"
                  fill="#f97316"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="mediumPatterns"
                  stackId="1"
                  stroke="#eab308"
                  fill="#eab308"
                  fillOpacity={0.4}
                />
                <Area
                  type="monotone"
                  dataKey="lowPatterns"
                  stackId="1"
                  stroke="#22c55e"
                  fill="#22c55e"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Pattern Type Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart className="h-5 w-5" />
            Pattern Type Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={patternTypeData.slice(0, 8)}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                />
                <Tooltip 
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
                          <p className="font-medium text-foreground capitalize">{label}</p>
                          <div className="space-y-1 text-sm">
                            <p className="text-blue-400">Occurrences: {data.count}</p>
                            <p className="text-green-400">Total Cost: ${data.cost.toLocaleString()}</p>
                            <p className="text-purple-400">Avg Severity: {data.avgSeverity.toFixed(1)}</p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="cost" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Cost Trend */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Cost Impact Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="displayDate" 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  axisLine={false}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Daily Cost']}
                />
                <Line
                  type="monotone"
                  dataKey="cost"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={{ fill: '#22c55e', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: '#22c55e' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TrendAnalysisChart;