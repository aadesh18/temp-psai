import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Target, 
  TrendingUp, 
  Calculator,
  PieChart,
  BarChart3,
  Lightbulb,
  Clock,
  DollarSign,
  Activity
} from 'lucide-react';

const ProfitOptimizationEngine: React.FC = () => {
  const [optimizationSessions, setOptimizationSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock profit optimization data
    const mockSessions = [
      {
        id: '1',
        session_type: 'pricing_optimization',
        current_metrics: {
          revenue: 45000,
          profit_margin: 18.5,
          job_completion_rate: 92,
          customer_satisfaction: 4.6
        },
        recommended_changes: {
          service_pricing: { increase: 12, confidence: 0.91 },
          resource_allocation: { efficiency_gain: 15, confidence: 0.87 },
          schedule_optimization: { time_savings: 8, confidence: 0.82 }
        },
        projected_impact: {
          revenue_increase: 8500,
          profit_margin_increase: 4.2,
          efficiency_gain: 12
        },
        implementation_status: 'ready',
        ai_confidence: 0.89
      },
      {
        id: '2',
        session_type: 'cost_reduction',
        current_metrics: {
          revenue: 38000,
          profit_margin: 15.2,
          operational_costs: 32200,
          waste_percentage: 8.5
        },
        recommended_changes: {
          material_optimization: { cost_reduction: 2400, confidence: 0.94 },
          route_optimization: { fuel_savings: 1200, confidence: 0.88 },
          inventory_management: { carrying_cost_reduction: 800, confidence: 0.76 }
        },
        projected_impact: {
          cost_savings: 4400,
          profit_margin_increase: 2.8,
          efficiency_gain: 7
        },
        implementation_status: 'in_progress',
        ai_confidence: 0.85
      }
    ];

    setOptimizationSessions(mockSessions);
    setLoading(false);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'border-green-400 text-green-400';
      case 'in_progress': return 'border-yellow-400 text-yellow-400';
      case 'completed': return 'border-blue-400 text-blue-400';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  const overallMetrics = {
    totalRevenuePotential: optimizationSessions.reduce((acc, session) => 
      acc + (session.projected_impact.revenue_increase || 0), 0),
    totalCostSavings: optimizationSessions.reduce((acc, session) => 
      acc + (session.projected_impact.cost_savings || 0), 0),
    avgConfidence: optimizationSessions.reduce((acc, session) => 
      acc + session.ai_confidence, 0) / optimizationSessions.length,
    readySessions: optimizationSessions.filter(s => s.implementation_status === 'ready').length
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2].map((i) => (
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
              <TrendingUp className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Revenue Potential</p>
                <p className="text-white font-semibold">${overallMetrics.totalRevenuePotential.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">Cost Savings</p>
                <p className="text-white font-semibold">${overallMetrics.totalCostSavings.toLocaleString()}</p>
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
              <Lightbulb className="h-5 w-5 text-yellow-400" />
              <div>
                <p className="text-white/60 text-sm">Ready to Implement</p>
                <p className="text-white font-semibold">{overallMetrics.readySessions}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Optimization Sessions */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-white text-lg font-semibold">Active Optimization Sessions</h3>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Lightbulb className="h-4 w-4 mr-2" />
            Start New Optimization
          </Button>
        </div>

        {optimizationSessions.map((session) => (
          <Card key={session.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Target className="h-5 w-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium capitalize">
                      {session.session_type.replace('_', ' ')} Session
                    </h4>
                    <p className="text-white/70 text-sm">
                      AI Confidence: {(session.ai_confidence * 100).toFixed(0)}%
                    </p>
                  </div>
                </div>
                
                <Badge variant="outline" className={getStatusColor(session.implementation_status)}>
                  {session.implementation_status.replace('_', ' ')}
                </Badge>
              </div>

              {/* Current Metrics */}
              <div className="mb-6">
                <h5 className="text-white/80 font-medium mb-3">Current Performance</h5>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(session.current_metrics).map(([key, value]) => (
                    <div key={key} className="p-3 bg-white/5 rounded-lg">
                      <p className="text-white/60 text-xs capitalize">{key.replace('_', ' ')}</p>
                       <p className="text-white font-semibold">
                         {key.includes('rate') || key.includes('satisfaction') ? String(value) : 
                          key.includes('percentage') ? `${value}%` :
                          typeof value === 'number' && value > 1000 ? `$${value.toLocaleString()}` : String(value)}
                       </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Changes */}
              <div className="mb-6">
                <h5 className="text-white/80 font-medium mb-3">AI Recommendations</h5>
                <div className="space-y-3">
                  {Object.entries(session.recommended_changes).map(([key, change]: [string, any]) => (
                    <div key={key} className="p-3 bg-white/5 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white/80 text-sm capitalize">{key.replace('_', ' ')}</span>
                        <Badge variant="outline" className="border-blue-400 text-blue-400 text-xs">
                          {(change.confidence * 100).toFixed(0)}% confidence
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={change.confidence * 100} className="flex-1 h-2" />
                        <span className="text-white font-medium text-sm">
                          {typeof Object.values(change)[0] === 'number' ? `${Object.values(change)[0]}% improvement` : 'Improvement'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projected Impact */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-3">Projected Impact</h5>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Object.entries(session.projected_impact).map(([key, value]) => (
                    <div key={key} className="p-3 bg-gradient-to-r from-green-600/20 to-blue-600/20 rounded-lg border border-green-400/20">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="h-4 w-4 text-green-400" />
                        <span className="text-white/80 text-sm capitalize">{key.replace('_', ' ')}</span>
                      </div>
                      <p className="text-white font-semibold text-lg">
                        {key.includes('increase') || key.includes('savings') ? 
                          `$${(value as number).toLocaleString()}` : 
                          `${value}%`}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  {session.implementation_status === 'ready' ? 'Implement Now' : 'Continue Session'}
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  View Details
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Customize
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProfitOptimizationEngine;