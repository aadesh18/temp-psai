import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  TrendingUp,
  TrendingDown,
  MessageSquare,
  Clock,
  Star,
  ThumbsUp,
  BarChart3,
  AlertCircle
} from 'lucide-react';

const TenantSatisfactionCorrelation: React.FC = () => {
  const [satisfactionData, setSatisfactionData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for tenant satisfaction correlation
    const mockSatisfactionData = {
      overall: {
        score: 4.6,
        trend: 'up',
        change: 0.3,
        totalResponses: 142
      },
      correlations: {
        responseTime: {
          correlation: 0.86,
          description: 'Strong positive correlation between response time and satisfaction',
          impact: 'high',
          currentAvg: '2.4 hours',
          targetAvg: '1.5 hours',
          potentialImprovement: 0.4
        },
        communicationQuality: {
          correlation: 0.78,
          description: 'Communication clarity significantly affects satisfaction scores',
          impact: 'high',
          currentScore: 4.2,
          targetScore: 4.7,
          potentialImprovement: 0.3
        },
        resolutionTime: {
          correlation: 0.72,
          description: 'Faster resolution times lead to higher satisfaction',
          impact: 'medium',
          currentAvg: '18 hours',
          targetAvg: '12 hours',
          potentialImprovement: 0.25
        },
        technicianProfessionalism: {
          correlation: 0.69,
          description: 'Technician behavior strongly impacts tenant experience',
          impact: 'medium',
          currentScore: 4.4,
          targetScore: 4.8,
          potentialImprovement: 0.2
        }
      },
      factors: [
        {
          factor: 'Response Time',
          currentImpact: 0.86,
          weight: 25,
          satisfaction: 4.2,
          trend: 'improving',
          recommendations: [
            'Implement 24/7 emergency response',
            'Improve initial response automation',
            'Add more staff during peak hours'
          ]
        },
        {
          factor: 'Communication Quality',
          currentImpact: 0.78,
          weight: 22,
          satisfaction: 4.4,
          trend: 'stable',
          recommendations: [
            'Standardize communication templates',
            'Provide communication training',
            'Implement multi-language support'
          ]
        },
        {
          factor: 'Resolution Quality',
          currentImpact: 0.72,
          weight: 20,
          satisfaction: 4.3,
          trend: 'improving',
          recommendations: [
            'Improve first-time fix rates',
            'Better technician training',
            'Quality assurance checks'
          ]
        },
        {
          factor: 'Follow-up Process',
          currentImpact: 0.65,
          weight: 18,
          satisfaction: 4.1,
          trend: 'declining',
          recommendations: [
            'Automated follow-up system',
            'Satisfaction surveys',
            'Proactive maintenance scheduling'
          ]
        },
        {
          factor: 'Convenience',
          currentImpact: 0.58,
          weight: 15,
          satisfaction: 4.0,
          trend: 'stable',
          recommendations: [
            'Flexible scheduling options',
            'Online booking system',
            'Mobile app for requests'
          ]
        }
      ],
      improvements: {
        implemented: [
          {
            action: 'Reduced average response time',
            before: '3.2 hours',
            after: '2.4 hours',
            impact: '+0.3 satisfaction score',
            date: '2024-01-15'
          },
          {
            action: 'Improved communication templates',
            before: '4.0 rating',
            after: '4.4 rating',
            impact: '+0.2 satisfaction score',
            date: '2024-02-01'
          }
        ],
        planned: [
          {
            action: 'Implement 24/7 emergency response',
            expectedImprovement: '+0.4 satisfaction score',
            timeline: '3 months',
            priority: 'high'
          },
          {
            action: 'Multi-language support system',
            expectedImprovement: '+0.2 satisfaction score',
            timeline: '2 months',
            priority: 'medium'
          }
        ]
      }
    };

    setSatisfactionData(mockSatisfactionData);
    setLoading(false);
  }, []);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving':
        return <TrendingUp className="h-4 w-4 text-green-400" />;
      case 'declining':
        return <TrendingDown className="h-4 w-4 text-red-400" />;
      default:
        return <BarChart3 className="h-4 w-4 text-yellow-400" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'improving':
        return 'text-green-400';
      case 'declining':
        return 'text-red-400';
      default:
        return 'text-yellow-400';
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-white/20 rounded w-1/4 mb-2"></div>
                <div className="h-6 bg-white/20 rounded w-1/2 mb-4"></div>
                <div className="h-4 bg-white/20 rounded w-3/4"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Users className="h-5 w-5" />
            Tenant Satisfaction Correlation
          </CardTitle>
          <p className="text-white/60">
            AI-powered analysis of factors affecting tenant satisfaction and actionable insights
          </p>
        </CardHeader>
      </Card>

      {/* Overall Satisfaction Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Overall Score</p>
                <p className="text-2xl font-bold text-white">{satisfactionData.overall.score}/5</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 text-sm">+{satisfactionData.overall.change}</span>
                </div>
              </div>
              <Star className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Response Time</p>
                <p className="text-2xl font-bold text-white">2.4h</p>
                <p className="text-green-400 text-sm">25% faster</p>
              </div>
              <Clock className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Communication</p>
                <p className="text-2xl font-bold text-white">4.4/5</p>
                <p className="text-blue-400 text-sm">Excellent</p>
              </div>
              <MessageSquare className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Total Responses</p>
                <p className="text-2xl font-bold text-white">{satisfactionData.overall.totalResponses}</p>
                <p className="text-green-400 text-sm">This month</p>
              </div>
              <ThumbsUp className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Correlation Analysis */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Satisfaction Factor Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {satisfactionData.factors.map((factor: any, index: number) => (
              <div key={index} className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <h4 className="text-white font-medium">{factor.factor}</h4>
                    <Badge variant="outline" className="border-white/20 text-white">
                      {factor.weight}% weight
                    </Badge>
                    <div className="flex items-center gap-1">
                      {getTrendIcon(factor.trend)}
                      <span className={`text-sm ${getTrendColor(factor.trend)}`}>
                        {factor.trend}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-semibold text-lg">{factor.satisfaction}/5</p>
                    <p className="text-white/60 text-sm">Current rating</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-white/70 text-sm">Correlation Impact</span>
                    <span className="text-white text-sm">{(factor.currentImpact * 100).toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full" 
                      style={{ width: `${factor.currentImpact * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-3">
                  <h5 className="text-white/80 font-medium mb-2">Improvement Recommendations</h5>
                  <div className="space-y-1">
                    {factor.recommendations.map((rec: string, recIndex: number) => (
                      <div key={recIndex} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                        <span className="text-white/70 text-sm">{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Improvement Tracking */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-400" />
              Implemented Improvements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {satisfactionData.improvements.implemented.map((improvement: any, index: number) => (
                <div key={index} className="p-3 bg-green-600/10 border border-green-400/30 rounded-lg">
                  <h4 className="text-green-200 font-medium mb-2">{improvement.action}</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-green-300/70">Before: {improvement.before}</p>
                      <p className="text-green-300/70">After: {improvement.after}</p>
                    </div>
                    <div>
                      <p className="text-green-300 font-medium">{improvement.impact}</p>
                      <p className="text-green-300/70">{improvement.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-blue-400" />
              Planned Improvements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {satisfactionData.improvements.planned.map((plan: any, index: number) => (
                <div key={index} className="p-3 bg-blue-600/10 border border-blue-400/30 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-blue-200 font-medium">{plan.action}</h4>
                    <Badge 
                      variant="outline" 
                      className={
                        plan.priority === 'high' 
                          ? 'border-red-400 text-red-400'
                          : 'border-yellow-400 text-yellow-400'
                      }
                    >
                      {plan.priority}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-blue-300 font-medium">{plan.expectedImprovement}</p>
                      <p className="text-blue-300/70">Expected impact</p>
                    </div>
                    <div>
                      <p className="text-blue-300">{plan.timeline}</p>
                      <p className="text-blue-300/70">Timeline</p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      Start Implementation
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TenantSatisfactionCorrelation;