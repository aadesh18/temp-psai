import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Brain, 
  TrendingDown, 
  AlertTriangle, 
  DollarSign, 
  Clock,
  Target,
  Lightbulb
} from 'lucide-react';

interface PredictiveInsightsProps {
  timeframe: string;
  selectedVendorId?: string;
}

const PredictiveInsights: React.FC<PredictiveInsightsProps> = ({
  timeframe,
  selectedVendorId
}) => {
  const insights = [
    {
      id: '1',
      type: 'performance_decline',
      severity: 'high',
      vendor: 'FireGuard Systems',
      prediction: 'Performance likely to drop below 75 in next 30 days',
      confidence: 87,
      action: 'Schedule performance review and training session',
      impact: 'Potential 15% increase in customer complaints',
      icon: <TrendingDown className="h-5 w-5" />
    },
    {
      id: '2',
      type: 'satisfaction_risk',
      severity: 'medium',
      vendor: 'Rapid HVAC Solutions',
      prediction: 'Customer satisfaction may decline due to communication issues',
      confidence: 73,
      action: 'Implement communication training program',
      impact: 'Risk of losing 2-3 priority contracts',
      icon: <AlertTriangle className="h-5 w-5" />
    },
    {
      id: '3',
      type: 'cost_increase',
      severity: 'low',
      vendor: 'Elite Restoration',
      prediction: 'Service costs expected to increase by 8% next quarter',
      confidence: 92,
      action: 'Negotiate new pricing structure or explore alternatives',
      impact: '$12K additional quarterly costs',
      icon: <DollarSign className="h-5 w-5" />
    }
  ];

  const recommendations = [
    {
      title: 'Vendor Diversification',
      description: 'Consider adding 2 more restoration vendors to reduce dependency',
      priority: 'high',
      timeframe: '30 days'
    },
    {
      title: 'Training Initiative',
      description: 'Implement quarterly communication skills training for all vendors',
      priority: 'medium',
      timeframe: '60 days'
    },
    {
      title: 'Performance Monitoring',
      description: 'Increase feedback collection frequency for underperforming vendors',
      priority: 'high',
      timeframe: '15 days'
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">AI Predictions</CardTitle>
            <Brain className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Active insights</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Avg Confidence</CardTitle>
            <Target className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">84%</div>
            <p className="text-xs text-muted-foreground">Prediction accuracy</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Actions Needed</CardTitle>
            <Lightbulb className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6</div>
            <p className="text-xs text-muted-foreground">Recommended actions</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-blue-600" />
            Predictive Insights
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            AI-powered predictions based on historical performance data and trends (0-100 scale)
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {insights.map((insight) => (
              <div key={insight.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${
                      insight.severity === 'high' ? 'bg-red-100 text-red-800' :
                      insight.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {insight.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold">{insight.vendor}</h4>
                      <p className="text-sm text-muted-foreground">{insight.prediction}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={
                      insight.severity === 'high' ? 'bg-red-100 text-red-800' :
                      insight.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }>
                      {insight.severity} risk
                    </Badge>
                    <Badge variant="outline">
                      {insight.confidence}% confidence
                    </Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                  <div>
                    <h5 className="text-sm font-medium text-green-700">Recommended Action</h5>
                    <p className="text-sm">{insight.action}</p>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-red-700">Expected Impact</h5>
                    <p className="text-sm">{insight.impact}</p>
                  </div>
                </div>
                
                <div className="flex justify-end pt-2">
                  <Button size="sm" variant="outline">
                    Take Action
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-yellow-500" />
            Strategic Recommendations
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Long-term strategies to optimize vendor performance and relationships
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                title: 'Vendor Diversification',
                description: 'Consider adding 2 more restoration vendors to reduce dependency',
                priority: 'high',
                timeframe: '30 days'
              },
              {
                title: 'Training Initiative',
                description: 'Implement quarterly communication skills training for all vendors',
                priority: 'medium',
                timeframe: '60 days'
              },
              {
                title: 'Performance Monitoring',
                description: 'Increase feedback collection frequency for underperforming vendors',
                priority: 'high',
                timeframe: '15 days'
              }
            ].map((rec, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-semibold">{rec.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Badge className={
                    rec.priority === 'high' ? 'bg-red-100 text-red-800' :
                    rec.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }>
                    {rec.priority}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {rec.timeframe}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PredictiveInsights;
