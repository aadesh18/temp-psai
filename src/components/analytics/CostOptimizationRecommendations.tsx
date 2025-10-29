import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Lightbulb, 
  DollarSign, 
  TrendingUp,
  Clock,
  Target,
  CheckCircle,
  AlertCircle,
  BarChart3,
  Calculator,
  Zap
} from 'lucide-react';

const CostOptimizationRecommendations: React.FC = () => {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock cost optimization recommendations
    const mockRecommendations = [
      {
        id: '1',
        recommendation_type: 'route_optimization',
        title: 'Optimize Daily Route Planning',
        description: 'AI analysis shows 23% reduction in travel time possible through smarter route sequencing and real-time traffic integration.',
        potential_savings: 4500,
        implementation_effort: 'low',
        priority_score: 9,
        estimated_roi: 580,
        implementation_timeline: '1-2 weeks',
        status: 'new',
        ai_confidence: 0.94,
        impact_areas: ['fuel_costs', 'labor_efficiency', 'customer_satisfaction'],
        target_entity_type: 'vendor'
      },
      {
        id: '2',
        recommendation_type: 'inventory_optimization',
        title: 'Smart Parts Inventory Management',
        description: 'Reduce carrying costs by 18% through predictive ordering and supplier consolidation. Eliminate duplicate stock across vehicles.',
        potential_savings: 3200,
        implementation_effort: 'medium',
        priority_score: 8,
        estimated_roi: 425,
        implementation_timeline: '3-4 weeks',
        status: 'in_progress',
        ai_confidence: 0.87,
        impact_areas: ['inventory_costs', 'cash_flow', 'storage_efficiency'],
        target_entity_type: 'vendor'
      },
      {
        id: '3',
        recommendation_type: 'energy_efficiency',
        title: 'Equipment Energy Optimization',
        description: 'Smart scheduling and equipment right-sizing can reduce energy costs by 15% across all properties while maintaining service quality.',
        potential_savings: 6800,
        implementation_effort: 'high',
        priority_score: 7,
        estimated_roi: 340,
        implementation_timeline: '6-8 weeks',
        status: 'new',
        ai_confidence: 0.82,
        impact_areas: ['energy_costs', 'environmental_impact', 'operational_efficiency'],
        target_entity_type: 'property'
      },
      {
        id: '4',
        recommendation_type: 'labor_optimization',
        title: 'Dynamic Staff Allocation',
        description: 'AI-powered workload balancing can reduce overtime costs by 25% while improving response times through better resource distribution.',
        potential_savings: 5500,
        implementation_effort: 'medium',
        priority_score: 8,
        estimated_roi: 450,
        implementation_timeline: '2-3 weeks',
        status: 'new',
        ai_confidence: 0.91,
        impact_areas: ['labor_costs', 'efficiency', 'work_life_balance'],
        target_entity_type: 'vendor'
      }
    ];

    setRecommendations(mockRecommendations);
    setLoading(false);
  }, []);

  const getEffortColor = (effort: string) => {
    switch (effort) {
      case 'low': return 'border-green-400 text-green-400';
      case 'medium': return 'border-yellow-400 text-yellow-400';
      case 'high': return 'border-red-400 text-red-400';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'border-blue-400 text-blue-400';
      case 'in_progress': return 'border-yellow-400 text-yellow-400';
      case 'completed': return 'border-green-400 text-green-400';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  const getPriorityColor = (score: number) => {
    if (score >= 8) return 'text-red-400';
    if (score >= 6) return 'text-yellow-400';
    return 'text-green-400';
  };

  const overallMetrics = {
    totalSavings: recommendations.reduce((acc, rec) => acc + rec.potential_savings, 0),
    avgROI: recommendations.reduce((acc, rec) => acc + rec.estimated_roi, 0) / recommendations.length,
    avgConfidence: recommendations.reduce((acc, rec) => acc + rec.ai_confidence, 0) / recommendations.length,
    highPriorityItems: recommendations.filter(rec => rec.priority_score >= 8).length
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
                <div className="h-20 bg-white/20 rounded"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Total Savings Potential</p>
                <p className="text-white font-semibold">${overallMetrics.totalSavings.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">Average ROI</p>
                <p className="text-white font-semibold">{overallMetrics.avgROI.toFixed(0)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-purple-400" />
              <div>
                <p className="text-white/60 text-sm">AI Confidence</p>
                <p className="text-white font-semibold">{(overallMetrics.avgConfidence * 100).toFixed(0)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-400" />
              <div>
                <p className="text-white/60 text-sm">High Priority</p>
                <p className="text-white font-semibold">{overallMetrics.highPriorityItems}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cost Optimization Recommendations */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-white text-lg font-semibold">AI-Powered Cost Optimization</h3>
          <Button className="bg-yellow-600 hover:bg-yellow-700">
            <Calculator className="h-4 w-4 mr-2" />
            Generate New Recommendations
          </Button>
        </div>

        {recommendations.map((recommendation) => (
          <Card key={recommendation.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Lightbulb className="h-5 w-5 text-yellow-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{recommendation.title}</h4>
                    <p className="text-white/70 text-sm capitalize">
                      {recommendation.recommendation_type.replace('_', ' ')} • {recommendation.target_entity_type}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getEffortColor(recommendation.implementation_effort)}>
                    {recommendation.implementation_effort} effort
                  </Badge>
                  <Badge variant="outline" className={getStatusColor(recommendation.status)}>
                    {recommendation.status.replace('_', ' ')}
                  </Badge>
                  <Badge variant="outline" className="border-white/20 text-white">
                    Priority {recommendation.priority_score}/10
                  </Badge>
                </div>
              </div>

              {/* Description */}
              <div className="mb-4">
                <p className="text-white/80 text-sm leading-relaxed">
                  {recommendation.description}
                </p>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-green-600/20 to-blue-600/20 rounded-lg border border-green-400/20">
                  <div className="flex items-center gap-2 mb-1">
                    <DollarSign className="h-4 w-4 text-green-400" />
                    <span className="text-white/80 text-sm">Potential Savings</span>
                  </div>
                  <p className="text-white font-semibold text-lg">${recommendation.potential_savings.toLocaleString()}</p>
                  <p className="text-green-400 text-xs">Monthly estimate</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">ROI</span>
                  </div>
                  <p className="text-white font-semibold text-lg">{recommendation.estimated_roi}%</p>
                  <p className="text-blue-400 text-xs">Annual return</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="h-4 w-4 text-purple-400" />
                    <span className="text-white/80 text-sm">Timeline</span>
                  </div>
                  <p className="text-white font-semibold text-lg">{recommendation.implementation_timeline}</p>
                  <p className="text-purple-400 text-xs">Implementation</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Target className="h-4 w-4 text-orange-400" />
                    <span className="text-white/80 text-sm">Confidence</span>
                  </div>
                  <p className="text-white font-semibold text-lg">{(recommendation.ai_confidence * 100).toFixed(0)}%</p>
                  <div className="mt-1">
                    <Progress value={recommendation.ai_confidence * 100} className="h-2" />
                  </div>
                </div>
              </div>

              {/* Impact Areas */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-2 flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-cyan-400" />
                  Impact Areas
                </h5>
                <div className="flex flex-wrap gap-2">
                  {recommendation.impact_areas.map((area: string) => (
                    <Badge key={area} variant="outline" className="border-cyan-400 text-cyan-400 text-xs">
                      {area.replace('_', ' ')}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Priority Indicator */}
              <div className="mb-4 p-3 bg-white/5 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="text-white/80 font-medium flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-yellow-400" />
                    Priority Analysis
                  </h5>
                  <span className={`font-bold text-lg ${getPriorityColor(recommendation.priority_score)}`}>
                    {recommendation.priority_score}/10
                  </span>
                </div>
                <Progress value={recommendation.priority_score * 10} className="h-3" />
                <div className="mt-2 text-sm text-white/60">
                  {recommendation.priority_score >= 8 && "🔥 High priority - immediate attention recommended"}
                  {recommendation.priority_score >= 6 && recommendation.priority_score < 8 && "⚡ Medium priority - schedule within next month"}
                  {recommendation.priority_score < 6 && "📋 Low priority - consider for future planning"}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  {recommendation.status === 'new' ? 'Start Implementation' : 'Continue'}
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Detailed Analysis
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Impact Calculator
                </Button>
                {recommendation.status === 'new' && (
                  <Button size="sm" variant="outline" className="border-red-400 text-red-400 hover:bg-red-400/10">
                    Dismiss
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CostOptimizationRecommendations;