
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  DollarSign,
  Shield,
  Brain,
  Zap,
  Users
} from 'lucide-react';

const EmergencyAnalytics = () => {
  const analytics = {
    responseMetrics: {
      averageResponseTime: '4.2 minutes',
      emergencyResolutionTime: '2.3 hours',
      preventionSuccessRate: 89,
      costSavingsYTD: '$2.3M'
    },
    aiPerformance: {
      predictionAccuracy: 94,
      automationRate: 87,
      vendorOptimization: 92,
      insuranceApprovalRate: 96
    },
    businessImpact: {
      downtimeReduction: 78,
      tenantSatisfaction: 91,
      operationalEfficiency: 85,
      riskMitigation: 93
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-blue-600" />
            Advanced Emergency Analytics Dashboard
          </CardTitle>
          <p className="text-blue-700">
            Comprehensive performance metrics showing the impact of AI-powered emergency management
          </p>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4 text-blue-600" />
              Response Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700">{analytics.responseMetrics.averageResponseTime}</div>
            <p className="text-xs text-green-600">↓78% improvement</p>
            <Progress value={78} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Brain className="h-4 w-4 text-purple-600" />
              AI Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-700">{analytics.aiPerformance.predictionAccuracy}%</div>
            <p className="text-xs text-purple-600">Prediction success</p>
            <Progress value={analytics.aiPerformance.predictionAccuracy} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-green-600" />
              Cost Savings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">{analytics.responseMetrics.costSavingsYTD}</div>
            <p className="text-xs text-green-600">YTD prevention savings</p>
            <Progress value={85} className="h-2 mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Shield className="h-4 w-4 text-orange-600" />
              Prevention Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-700">{analytics.responseMetrics.preventionSuccessRate}%</div>
            <p className="text-xs text-orange-600">Emergencies prevented</p>
            <Progress value={analytics.responseMetrics.preventionSuccessRate} className="h-2 mt-2" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-600" />
              AI Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(analytics.aiPerformance).map(([key, value]) => (
              <div key={key}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                  <span className="text-sm font-bold">{value}%</span>
                </div>
                <Progress value={value} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-indigo-600" />
              Business Impact
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(analytics.businessImpact).map(([key, value]) => (
              <div key={key}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                  <span className="text-sm font-bold">{value}%</span>
                </div>
                <Progress value={value} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            Impact Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-700">↓89%</div>
              <div className="text-sm text-gray-600">Response Time vs Manual</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-700">↓67%</div>
              <div className="text-sm text-gray-600">Emergency Costs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-700">↑94%</div>
              <div className="text-sm text-gray-600">Prevention Success</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmergencyAnalytics;
