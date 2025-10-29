
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  Eye, 
  AlertTriangle, 
  TrendingUp,
  Shield,
  Zap,
  Target,
  Activity,
  Radar,
  Lightbulb,
  Clock,
  BarChart3
} from 'lucide-react';

const RiskAssessment = () => {
  const [overallRiskScore] = useState(23); // Lower is better for risk
  const [monitoringActive] = useState(true);

  const riskCategories = [
    {
      category: 'Fire Risk',
      score: 18,
      trend: 'decreasing',
      factors: ['NFPA compliance', 'Sprinkler systems', 'Fire detection'],
      lastUpdate: '2 hours ago',
      status: 'low'
    },
    {
      category: 'Natural Disasters',
      score: 35,
      trend: 'stable',
      factors: ['Geographic location', 'Building materials', 'Emergency preparedness'],
      lastUpdate: '1 day ago',
      status: 'moderate'
    },
    {
      category: 'Security Threats',
      score: 22,
      trend: 'decreasing',
      factors: ['Access control', 'Surveillance systems', 'Security protocols'],
      lastUpdate: '3 hours ago',
      status: 'low'
    },
    {
      category: 'Equipment Failure',
      score: 28,
      trend: 'stable',
      factors: ['Maintenance schedules', 'Age of systems', 'Monitoring coverage'],
      lastUpdate: '5 hours ago',
      status: 'moderate'
    },
    {
      category: 'Environmental',
      score: 15,
      trend: 'decreasing',
      factors: ['Air quality', 'Water systems', 'Chemical storage'],
      lastUpdate: '1 hour ago',
      status: 'low'
    }
  ];

  const aiInsights = [
    {
      type: 'prediction',
      priority: 'high',
      title: 'HVAC System Alert',
      description: 'AI detected unusual vibration patterns in HVAC Unit #3',
      probability: 78,
      timeframe: '7-14 days',
      action: 'Schedule immediate inspection',
      impact: 'Potential system failure'
    },
    {
      type: 'optimization',
      priority: 'medium',
      title: 'Fire Suppression Enhancement',
      description: 'Recommendation to upgrade sprinkler coverage in Zone B',
      probability: 65,
      timeframe: '30-60 days',
      action: 'Review upgrade options',
      impact: '15% risk reduction'
    },
    {
      type: 'compliance',
      priority: 'low',
      title: 'Security System Update',
      description: 'Camera firmware updates available for enhanced monitoring',
      probability: 45,
      timeframe: '90 days',
      action: 'Schedule maintenance window',
      impact: 'Improved detection accuracy'
    }
  ];

  const monitoringMetrics = [
    { metric: 'Sensors Active', value: '247/250', status: 'excellent' },
    { metric: 'Data Points/Hour', value: '15.2K', status: 'optimal' },
    { metric: 'AI Accuracy', value: '94.7%', status: 'excellent' },
    { metric: 'Response Time', value: '< 30s', status: 'optimal' }
  ];

  const riskTrends = [
    { month: 'Jan', score: 32 },
    { month: 'Feb', score: 29 },
    { month: 'Mar', score: 26 },
    { month: 'Apr', score: 24 },
    { month: 'May', score: 23 }
  ];

  const getRiskColor = (status: string) => {
    switch (status) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'moderate':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'decreasing':
        return <TrendingUp className="h-4 w-4 text-green-500 rotate-180" />;
      case 'increasing':
        return <TrendingUp className="h-4 w-4 text-red-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const getMetricStatus = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'text-green-600';
      case 'optimal':
        return 'text-blue-600';
      case 'good':
        return 'text-yellow-600';
      default:
        return 'text-gray-600';
    }
  };

  const getBadgeClassName = (status: string) => {
    if (status === 'excellent') return 'bg-green-100 text-green-800';
    if (status === 'optimal') return 'bg-blue-100 text-blue-800';
    return 'bg-yellow-100 text-yellow-800';
  };

  const getPriorityBadgeClassName = (priority: string) => {
    if (priority === 'high') return 'bg-red-500 text-white';
    if (priority === 'medium') return 'bg-yellow-500 text-white';
    return 'bg-blue-500 text-white';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Brain className="h-8 w-8" />
            AI Risk Assessment Engine
          </h1>
          <p className="text-white/80">Predictive analytics and continuous risk monitoring</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className={monitoringActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
            {monitoringActive ? 'AI Monitoring Active' : 'Monitoring Offline'}
          </Badge>
          <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white">
            <Radar className="h-4 w-4 mr-2" />
            Deep Scan
          </Button>
        </div>
      </div>

      {/* Overall Risk Score */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-purple-600" />
            Overall Risk Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Risk Score (Lower is Better)</span>
              <span className="text-2xl font-bold text-green-600">{overallRiskScore}/100</span>
            </div>
            <Progress value={100 - overallRiskScore} className="h-3" />
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-bold text-green-600">Low Risk</div>
                <div className="text-xs text-muted-foreground">Property Status</div>
              </div>
              <div>
                <div className="text-lg font-bold text-blue-600">AI Powered</div>
                <div className="text-xs text-muted-foreground">Monitoring</div>
              </div>
              <div>
                <div className="text-lg font-bold text-purple-600">Predictive</div>
                <div className="text-xs text-muted-foreground">Analytics</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Monitoring Metrics */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-blue-600" />
            Real-Time Monitoring Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {monitoringMetrics.map((metric, index) => (
              <div key={index} className="text-center p-4 rounded-lg border">
                <div className={`text-xl font-bold ${getMetricStatus(metric.status)}`}>
                  {metric.value}
                </div>
                <div className="text-sm text-muted-foreground">{metric.metric}</div>
                <Badge className={`mt-2 ${getBadgeClassName(metric.status)}`}>
                  {metric.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Risk Categories */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-orange-600" />
            Risk Category Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {riskCategories.map((category, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="font-semibold">{category.category}</div>
                      <div className="text-sm text-muted-foreground">
                        Last updated: {category.lastUpdate}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {getTrendIcon(category.trend)}
                    <div className="text-right">
                      <div className="text-lg font-bold text-purple-600">{category.score}/100</div>
                      <Badge className={getRiskColor(category.status)}>
                        {category.status} risk
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <Progress value={100 - category.score} className="h-2 mb-3" />
                
                <div className="flex flex-wrap gap-2">
                  {category.factors.map((factor, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {factor}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Insights & Predictions */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-yellow-600" />
            AI Insights & Predictions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {aiInsights.map((insight, index) => (
              <div key={index} className={`p-4 rounded-lg border ${getPriorityColor(insight.priority)}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {insight.type}
                      </Badge>
                      <Badge className={`text-xs ${getPriorityBadgeClassName(insight.priority)}`}>
                        {insight.priority} priority
                      </Badge>
                      <div className="text-xs text-muted-foreground">
                        {insight.probability}% confidence
                      </div>
                    </div>
                    <div className="font-medium text-sm mb-1">{insight.title}</div>
                    <div className="text-sm text-muted-foreground mb-2">{insight.description}</div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="font-medium">Timeframe:</span> {insight.timeframe}
                      </div>
                      <div>
                        <span className="font-medium">Impact:</span> {insight.impact}
                      </div>
                      <div>
                        <span className="font-medium">Action:</span> {insight.action}
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Zap className="h-3 w-3 mr-1" />
                    Act Now
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Risk Trend Analysis */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-green-600" />
            Risk Trend Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Risk Reduction Progress</span>
              <span className="text-sm text-green-600 font-medium">
                -{(riskTrends[0].score - riskTrends[riskTrends.length - 1].score)} points improvement
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {riskTrends.map((trend, index) => (
                <div key={index} className="text-center">
                  <div className="text-lg font-bold text-purple-600">{trend.score}</div>
                  <div className="text-xs text-muted-foreground">{trend.month}</div>
                  <div className="h-2 bg-gray-200 rounded mt-1">
                    <div 
                      className="h-full bg-purple-600 rounded"
                      style={{ width: `${100 - trend.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Response Status */}
      <Card className="bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-800">
            <AlertTriangle className="h-5 w-5" />
            Emergency Response Readiness
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">&lt; 5min</div>
              <div className="text-sm text-red-700">Response Time</div>
              <div className="text-xs text-muted-foreground mt-1">Emergency activation</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">98.7%</div>
              <div className="text-sm text-red-700">System Uptime</div>
              <div className="text-xs text-muted-foreground mt-1">Monitoring reliability</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">24/7</div>
              <div className="text-sm text-red-700">AI Monitoring</div>
              <div className="text-xs text-muted-foreground mt-1">Continuous surveillance</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RiskAssessment;
