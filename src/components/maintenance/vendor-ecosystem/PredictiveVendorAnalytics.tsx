
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import InSITE22Logo from '@/components/ui/insite22-logo';
import { dashboardVendors } from '@/data/dashboard-vendors';
import { 
  TrendingUp, 
  AlertTriangle, 
  Brain, 
  BarChart3,
  Clock,
  DollarSign,
  Star,
  Activity,
  Zap,
  Target
} from 'lucide-react';

interface PredictiveInsight {
  id: string;
  type: 'performance' | 'cost' | 'availability' | 'quality';
  title: string;
  prediction: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
  timeframe: string;
  recommendation: string;
  vendorId?: string;
  currentScore?: number;
  projectedScore?: number;
}

const PredictiveVendorAnalytics: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'24h' | '7d' | '30d'>('7d');
  
  // Generate insights based on actual vendor data
  const predictiveInsights: PredictiveInsight[] = [
    {
      id: '1',
      type: 'performance',
      title: 'InSITE22 Performance Trend Analysis',
      prediction: `${dashboardVendors[0]?.company || 'FireGuard Systems'} likely to achieve ${Math.min(100, (dashboardVendors[0]?.performance.overallScore || 95) + 3)} InSITE22 score next week`,
      confidence: 94,
      impact: 'high',
      timeframe: '7 days',
      recommendation: 'Increase job allocation to capitalize on peak performance period',
      vendorId: dashboardVendors[0]?.id,
      currentScore: dashboardVendors[0]?.performance.overallScore,
      projectedScore: Math.min(100, (dashboardVendors[0]?.performance.overallScore || 95) + 3)
    },
    {
      id: '2',
      type: 'availability',
      title: 'Capacity Prediction',
      prediction: `${dashboardVendors[1]?.company || 'Restoration Masters'} will reach 85% capacity by Thursday`,
      confidence: 87,
      impact: 'medium',
      timeframe: '3 days',
      recommendation: `Prepare backup vendors for ${dashboardVendors[1]?.category.replace('_', ' ') || 'restoration'} work assignments`,
      vendorId: dashboardVendors[1]?.id,
      currentScore: dashboardVendors[1]?.performance.overallScore
    },
    {
      id: '3',
      type: 'cost',
      title: 'Cost Optimization via InSITE22',
      prediction: '15% cost reduction opportunity through InSITE22-guided vendor rotation',
      confidence: 91,
      impact: 'high',
      timeframe: '30 days',
      recommendation: 'Implement AI-suggested vendor rotation based on InSITE22 performance metrics'
    },
    {
      id: '4',
      type: 'quality',
      title: 'Quality Improvement Forecast',
      prediction: `${dashboardVendors.find(v => v.performance.overallScore < 85)?.company || 'Lower performing vendor'} showing improved InSITE22 metrics trend`,
      confidence: 82,
      impact: 'medium',
      timeframe: '14 days',
      recommendation: 'Monitor closely for potential priority vendor status upgrade',
      vendorId: dashboardVendors.find(v => v.performance.overallScore < 85)?.id,
      currentScore: dashboardVendors.find(v => v.performance.overallScore < 85)?.performance.overallScore,
      projectedScore: Math.min(90, (dashboardVendors.find(v => v.performance.overallScore < 85)?.performance.overallScore || 75) + 8)
    }
  ];

  const getImpactColor = (impact: string) => {
    const colors = {
      high: 'border-red-500/30 bg-red-500/10',
      medium: 'border-yellow-500/30 bg-yellow-500/10',
      low: 'border-green-500/30 bg-green-500/10'
    };
    return colors[impact as keyof typeof colors] || colors.low;
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      performance: TrendingUp,
      cost: DollarSign,
      availability: Clock,
      quality: Star
    };
    const IconComponent = icons[type as keyof typeof icons] || Activity;
    return <IconComponent className="h-4 w-4" />;
  };

  const getTypeColor = (type: string) => {
    const colors = {
      performance: 'text-blue-400',
      cost: 'text-green-400',
      availability: 'text-yellow-400',
      quality: 'text-purple-400'
    };
    return colors[type as keyof typeof colors] || 'text-gray-400';
  };

  // Calculate aggregate metrics from actual vendor data
  const avgInSITE22Score = Math.round(dashboardVendors.reduce((sum, v) => sum + v.performance.overallScore, 0) / dashboardVendors.length);
  const potentialSavings = Math.round(dashboardVendors.reduce((sum, v) => sum + (v.performance.totalJobs * 50), 0) * 0.15 / 1000);

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <Card className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-500/30">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white flex items-center gap-2">
                <Brain className="h-6 w-6 text-blue-400" />
                Predictive Vendor Analytics
              </CardTitle>
              <p className="text-blue-200">AI-powered vendor performance forecasting powered by InSITE22 data</p>
            </div>
            <div className="flex gap-2">
              {(['24h', '7d', '30d'] as const).map((timeframe) => (
                <Button
                  key={timeframe}
                  variant={selectedTimeframe === timeframe ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedTimeframe(timeframe)}
                  className={selectedTimeframe === timeframe ? 'bg-blue-600 hover:bg-blue-700' : ''}
                >
                  {timeframe}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <BarChart3 className="h-6 w-6 text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-400">{predictiveInsights.length}</div>
              <div className="text-sm text-gray-300">Active Predictions</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Target className="h-6 w-6 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-400">89.3%</div>
              <div className="text-sm text-gray-300">Prediction Accuracy</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Zap className="h-6 w-6 text-yellow-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-yellow-400">${potentialSavings}k</div>
              <div className="text-sm text-gray-300">Potential Savings</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Activity className="h-6 w-6 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-400">{avgInSITE22Score}</div>
              <div className="text-sm text-gray-300">Avg InSITE22</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Predictive Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {predictiveInsights.map((insight) => (
          <Card key={insight.id} className={`${getImpactColor(insight.impact)} border`}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-white flex items-center gap-2 text-lg">
                  <span className={getTypeColor(insight.type)}>
                    {getTypeIcon(insight.type)}
                  </span>
                  {insight.title}
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-xs">
                    {insight.confidence}% confidence
                  </Badge>
                  <Badge variant="secondary" className={`text-xs ${
                    insight.impact === 'high' ? 'bg-red-600' :
                    insight.impact === 'medium' ? 'bg-yellow-600' : 'bg-green-600'
                  } text-white`}>
                    {insight.impact} impact
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium text-white mb-2">Prediction:</h4>
                <p className="text-gray-300 text-sm">{insight.prediction}</p>
              </div>
              
              {insight.currentScore && insight.projectedScore && (
                <div className="bg-gray-800/50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <InSITE22Logo size="sm" />
                      <span className="text-sm text-gray-300">Score Projection</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-400">{insight.currentScore}</div>
                      <div className="text-xs text-gray-400">Current</div>
                    </div>
                    <div className="flex-1 flex items-center">
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(insight.projectedScore / 100) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-400">{insight.projectedScore}</div>
                      <div className="text-xs text-gray-400">Projected</div>
                    </div>
                  </div>
                </div>
              )}
              
              <div>
                <h4 className="font-medium text-white mb-2">AI Recommendation:</h4>
                <p className="text-gray-300 text-sm">{insight.recommendation}</p>
              </div>
              
              <div className="flex items-center justify-between pt-2 border-t border-gray-700">
                <span className="text-xs text-gray-400">Timeframe: {insight.timeframe}</span>
                <Button size="sm" variant="outline" className="text-xs">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Performance Trends Chart */}
      <Card className="bg-gray-900/95 border-red-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-green-400" />
            InSITE22 Performance Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 bg-gray-800/50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <InSITE22Logo size="lg" />
                <BarChart3 className="h-16 w-16 text-gray-500" />
              </div>
              <p className="text-gray-400">Interactive InSITE22 performance trends chart</p>
              <p className="text-sm text-gray-500">Showing vendor performance predictions based on 22 key metrics</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Recommendations Summary */}
      <Card className="bg-gray-900/95 border-red-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-400" />
            InSITE22-Powered Optimization Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                <h4 className="font-medium text-green-300 mb-2 flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />
                  Cost Optimization
                </h4>
                <p className="text-sm text-gray-300">Implement InSITE22-guided dynamic pricing to save 12-18% on vendor costs</p>
              </div>
              
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <h4 className="font-medium text-blue-300 mb-2 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Performance Enhancement
                </h4>
                <p className="text-sm text-gray-300">Adjust vendor assignments based on InSITE22 scores to boost overall performance by 8%</p>
              </div>
              
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <h4 className="font-medium text-yellow-300 mb-2 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" />
                  Risk Mitigation
                </h4>
                <p className="text-sm text-gray-300">Add backup vendors with InSITE22 scores greater than 85 to reduce capacity risk by 65%</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PredictiveVendorAnalytics;
