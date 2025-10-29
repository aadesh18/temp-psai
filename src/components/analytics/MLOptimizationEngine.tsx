import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Settings, 
  TrendingUp, 
  Target,
  Zap,
  BarChart3,
  CheckCircle,
  Clock,
  DollarSign
} from 'lucide-react';

const MLOptimizationEngine: React.FC = () => {
  const [optimizations, setOptimizations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock ML optimization data
    const mockOptimizations = [
      {
        id: '1',
        optimization_type: 'route_optimization',
        target_entity_type: 'technician_routes',
        baseline_metrics: {
          average_travel_time: 45,
          fuel_cost_per_day: 85,
          jobs_completed_per_day: 6.2,
          customer_satisfaction: 4.1
        },
        optimized_metrics: {
          average_travel_time: 32,
          fuel_cost_per_day: 58,
          jobs_completed_per_day: 8.1,
          customer_satisfaction: 4.5
        },
        improvement_percentage: 28.9,
        optimization_algorithm: 'genetic_algorithm',
        convergence_status: 'converged',
        iterations_count: 245,
        processing_time_seconds: 18,
        optimization_confidence: 0.94,
        implementation_status: 'approved',
        roi_analysis: {
          daily_savings: 142,
          monthly_savings: 4260,
          payback_period_days: 12
        },
        created_at: new Date().toISOString()
      },
      {
        id: '2',
        optimization_type: 'resource_allocation',
        target_entity_type: 'maintenance_teams',
        baseline_metrics: {
          team_utilization: 68,
          average_response_time: 2.8,
          cost_per_job: 180,
          overtime_hours: 15.2
        },
        optimized_metrics: {
          team_utilization: 85,
          average_response_time: 1.9,
          cost_per_job: 142,
          overtime_hours: 8.1
        },
        improvement_percentage: 25.0,
        optimization_algorithm: 'linear_programming',
        convergence_status: 'converged',
        iterations_count: 89,
        processing_time_seconds: 12,
        optimization_confidence: 0.91,
        implementation_status: 'implemented',
        roi_analysis: {
          daily_savings: 890,
          monthly_savings: 26700,
          payback_period_days: 8
        },
        created_at: new Date().toISOString()
      },
      {
        id: '3',
        optimization_type: 'scheduling',
        target_entity_type: 'maintenance_schedules',
        baseline_metrics: {
          schedule_conflicts: 12,
          customer_complaints: 8,
          emergency_calls: 23,
          technician_idle_time: 18.5
        },
        optimized_metrics: {
          schedule_conflicts: 3,
          customer_complaints: 2,
          emergency_calls: 14,
          technician_idle_time: 7.2
        },
        improvement_percentage: 61.1,
        optimization_algorithm: 'reinforcement_learning',
        convergence_status: 'converged',
        iterations_count: 1250,
        processing_time_seconds: 45,
        optimization_confidence: 0.87,
        implementation_status: 'pending',
        roi_analysis: {
          daily_savings: 650,
          monthly_savings: 19500,
          payback_period_days: 15
        },
        created_at: new Date().toISOString()
      }
    ];

    setOptimizations(mockOptimizations);
    setLoading(false);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'implemented': return 'border-green-400 text-green-400';
      case 'approved': return 'border-blue-400 text-blue-400';
      case 'pending': return 'border-yellow-400 text-yellow-400';
      default: return 'border-red-400 text-red-400';
    }
  };

  const getAlgorithmColor = (algorithm: string) => {
    switch (algorithm) {
      case 'genetic_algorithm': return 'border-purple-400 text-purple-400';
      case 'linear_programming': return 'border-blue-400 text-blue-400';
      case 'reinforcement_learning': return 'border-green-400 text-green-400';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  const summaryStats = {
    totalOptimizations: optimizations.length,
    avgImprovement: optimizations.reduce((acc, opt) => acc + opt.improvement_percentage, 0) / optimizations.length,
    totalMonthlySavings: optimizations.reduce((acc, opt) => acc + opt.roi_analysis.monthly_savings, 0),
    implementedCount: optimizations.filter(opt => opt.implementation_status === 'implemented').length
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
              <Settings className="h-5 w-5 text-yellow-400" />
              <div>
                <p className="text-white/60 text-sm">Total Optimizations</p>
                <p className="text-white font-semibold">{summaryStats.totalOptimizations}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Improvement</p>
                <p className="text-white font-semibold">{summaryStats.avgImprovement.toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Monthly Savings</p>
                <p className="text-white font-semibold">${summaryStats.totalMonthlySavings.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">Implemented</p>
                <p className="text-white font-semibold">{summaryStats.implementedCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ML Optimization Results */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-white text-lg font-semibold">ML Optimization Results</h3>
          <Button className="bg-yellow-600 hover:bg-yellow-700">
            <Settings className="h-4 w-4 mr-2" />
            Run New Optimization
          </Button>
        </div>

        {optimizations.map((optimization) => (
          <Card key={optimization.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Settings className="h-5 w-5 text-yellow-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium capitalize">
                      {optimization.optimization_type.replace('_', ' ')} Optimization
                    </h4>
                    <p className="text-white/70 text-sm">
                      {optimization.target_entity_type.replace('_', ' ')} • {optimization.iterations_count} iterations
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getAlgorithmColor(optimization.optimization_algorithm)}>
                    {optimization.optimization_algorithm.replace('_', ' ')}
                  </Badge>
                  <Badge variant="outline" className={getStatusColor(optimization.implementation_status)}>
                    {optimization.implementation_status}
                  </Badge>
                </div>
              </div>

              {/* Improvement Metrics */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-3">
                  <h5 className="text-white/80 font-medium">Overall Improvement</h5>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-green-400" />
                    <span className="text-green-400 font-bold text-lg">
                      +{optimization.improvement_percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
                <Progress value={optimization.improvement_percentage} className="h-3" />
              </div>

              {/* Baseline vs Optimized Metrics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
                <div>
                  <h5 className="text-white/80 font-medium mb-3">Baseline Metrics</h5>
                  <div className="space-y-2">
                    {Object.entries(optimization.baseline_metrics).map(([key, value]) => (
                      <div key={key} className="p-2 bg-white/5 rounded flex justify-between">
                        <span className="text-white/70 capitalize text-sm">{key.replace('_', ' ')}</span>
                        <span className="text-white font-medium">{String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="text-white/80 font-medium mb-3">Optimized Metrics</h5>
                  <div className="space-y-2">
                    {Object.entries(optimization.optimized_metrics).map(([key, value]) => (
                      <div key={key} className="p-2 bg-gradient-to-r from-green-600/20 to-blue-600/20 rounded border border-green-400/20 flex justify-between">
                        <span className="text-green-200 capitalize text-sm">{key.replace('_', ' ')}</span>
                        <span className="text-white font-medium">{String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Algorithm Performance */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="h-4 w-4 text-purple-400" />
                    <span className="text-white/80 text-sm">Convergence</span>
                  </div>
                  <p className="text-white font-semibold capitalize">{optimization.convergence_status}</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">Confidence</span>
                  </div>
                  <p className="text-white font-semibold">{(optimization.optimization_confidence * 100).toFixed(0)}%</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-yellow-400" />
                    <span className="text-white/80 text-sm">Processing Time</span>
                  </div>
                  <p className="text-white font-semibold">{optimization.processing_time_seconds}s</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="h-4 w-4 text-orange-400" />
                    <span className="text-white/80 text-sm">Iterations</span>
                  </div>
                  <p className="text-white font-semibold">{optimization.iterations_count}</p>
                </div>
              </div>

              {/* ROI Analysis */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-3">ROI Analysis</h5>
                <div className="p-4 bg-gradient-to-r from-green-600/20 to-blue-600/20 rounded-lg border border-green-400/20">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <DollarSign className="h-6 w-6 text-green-400 mx-auto mb-2" />
                      <p className="text-green-200 text-sm">Daily Savings</p>
                      <p className="text-white font-bold text-xl">${optimization.roi_analysis.daily_savings}</p>
                    </div>
                    <div className="text-center">
                      <TrendingUp className="h-6 w-6 text-blue-400 mx-auto mb-2" />
                      <p className="text-blue-200 text-sm">Monthly Savings</p>
                      <p className="text-white font-bold text-xl">${optimization.roi_analysis.monthly_savings.toLocaleString()}</p>
                    </div>
                    <div className="text-center">
                      <Clock className="h-6 w-6 text-purple-400 mx-auto mb-2" />
                      <p className="text-purple-200 text-sm">Payback Period</p>
                      <p className="text-white font-bold text-xl">{optimization.roi_analysis.payback_period_days} days</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                {optimization.implementation_status === 'pending' && (
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    Approve Implementation
                  </Button>
                )}
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  View Detailed Analysis
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Export Results
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Rerun Optimization
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MLOptimizationEngine;