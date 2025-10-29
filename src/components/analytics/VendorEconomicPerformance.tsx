import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Activity, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  BarChart3,
  Target,
  Users,
  Clock,
  Star,
  Award
} from 'lucide-react';

const VendorEconomicPerformance: React.FC = () => {
  const [performanceData, setPerformanceData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock vendor economic performance data
    const mockPerformance = [
      {
        id: '1',
        vendor_name: 'Elite HVAC Solutions',
        period: 'Q4 2024',
        total_revenue: 485000,
        total_jobs: 156,
        average_job_value: 3109,
        profit_margin: 24.5,
        efficiency_score: 8.7,
        customer_satisfaction_impact: 4.8,
        market_share_percentage: 12.3,
        cost_per_job: 2347,
        revenue_growth_rate: 18.5,
        performance_grade: 'A+',
        trends: {
          revenue: 'up',
          efficiency: 'up',
          satisfaction: 'stable'
        }
      },
      {
        id: '2',
        vendor_name: 'Quick Fix Plumbing',
        period: 'Q4 2024',
        total_revenue: 324000,
        total_jobs: 203,
        average_job_value: 1596,
        profit_margin: 19.2,
        efficiency_score: 7.4,
        customer_satisfaction_impact: 4.3,
        market_share_percentage: 8.7,
        cost_per_job: 1290,
        revenue_growth_rate: 12.8,
        performance_grade: 'B+',
        trends: {
          revenue: 'up',
          efficiency: 'stable',
          satisfaction: 'up'
        }
      },
      {
        id: '3',
        vendor_name: 'Metro Electrical Services',
        period: 'Q4 2024',
        total_revenue: 567000,
        total_jobs: 89,
        average_job_value: 6371,
        profit_margin: 21.8,
        efficiency_score: 9.1,
        customer_satisfaction_impact: 4.9,
        market_share_percentage: 15.2,
        cost_per_job: 4981,
        revenue_growth_rate: 22.3,
        performance_grade: 'A',
        trends: {
          revenue: 'up',
          efficiency: 'up',
          satisfaction: 'up'
        }
      }
    ];

    setPerformanceData(mockPerformance);
    setLoading(false);
  }, []);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-400" />;
      case 'down': return <TrendingDown className="h-4 w-4 text-red-400" />;
      default: return <Activity className="h-4 w-4 text-yellow-400" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'up': return 'text-green-400';
      case 'down': return 'text-red-400';
      default: return 'text-yellow-400';
    }
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'border-green-400 text-green-400';
    if (grade.startsWith('B')) return 'border-blue-400 text-blue-400';
    if (grade.startsWith('C')) return 'border-yellow-400 text-yellow-400';
    return 'border-red-400 text-red-400';
  };

  const overallMetrics = {
    totalRevenue: performanceData.reduce((acc, vendor) => acc + vendor.total_revenue, 0),
    avgProfitMargin: performanceData.reduce((acc, vendor) => acc + vendor.profit_margin, 0) / performanceData.length,
    avgEfficiency: performanceData.reduce((acc, vendor) => acc + vendor.efficiency_score, 0) / performanceData.length,
    avgGrowth: performanceData.reduce((acc, vendor) => acc + vendor.revenue_growth_rate, 0) / performanceData.length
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
                <p className="text-white/60 text-sm">Total Revenue</p>
                <p className="text-white font-semibold">${(overallMetrics.totalRevenue / 1000000).toFixed(1)}M</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Profit Margin</p>
                <p className="text-white font-semibold">{overallMetrics.avgProfitMargin.toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-purple-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Efficiency</p>
                <p className="text-white font-semibold">{overallMetrics.avgEfficiency.toFixed(1)}/10</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-orange-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Growth</p>
                <p className="text-white font-semibold">{overallMetrics.avgGrowth.toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vendor Performance Cards */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-white text-lg font-semibold">Vendor Economic Performance</h3>
          <Button className="bg-orange-600 hover:bg-orange-700">
            <BarChart3 className="h-4 w-4 mr-2" />
            Performance Report
          </Button>
        </div>

        {performanceData.map((vendor) => (
          <Card key={vendor.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Award className="h-5 w-5 text-orange-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{vendor.vendor_name}</h4>
                    <p className="text-white/70 text-sm">{vendor.period}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getGradeColor(vendor.performance_grade)}>
                    Grade {vendor.performance_grade}
                  </Badge>
                  <Badge variant="outline" className="border-blue-400 text-blue-400">
                    {vendor.market_share_percentage}% market share
                  </Badge>
                </div>
              </div>

              {/* Key Metrics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="h-4 w-4 text-green-400" />
                    <span className="text-white/80 text-sm">Revenue</span>
                  </div>
                  <p className="text-white font-semibold text-lg">${(vendor.total_revenue / 1000).toFixed(0)}K</p>
                  <div className="flex items-center gap-1 mt-1">
                    {getTrendIcon(vendor.trends.revenue)}
                    <span className={`text-xs ${getTrendColor(vendor.trends.revenue)}`}>
                      {vendor.revenue_growth_rate.toFixed(1)}%
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">Profit Margin</span>
                  </div>
                  <p className="text-white font-semibold text-lg">{vendor.profit_margin}%</p>
                  <div className="mt-1">
                    <Progress value={vendor.profit_margin} className="h-2" />
                  </div>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="h-4 w-4 text-purple-400" />
                    <span className="text-white/80 text-sm">Efficiency</span>
                  </div>
                  <p className="text-white font-semibold text-lg">{vendor.efficiency_score}/10</p>
                  <div className="flex items-center gap-1 mt-1">
                    {getTrendIcon(vendor.trends.efficiency)}
                    <span className={`text-xs ${getTrendColor(vendor.trends.efficiency)}`}>
                      Optimized
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="h-4 w-4 text-yellow-400" />
                    <span className="text-white/80 text-sm">Satisfaction</span>
                  </div>
                  <p className="text-white font-semibold text-lg">{vendor.customer_satisfaction_impact}/5</p>
                  <div className="flex items-center gap-1 mt-1">
                    {getTrendIcon(vendor.trends.satisfaction)}
                    <span className={`text-xs ${getTrendColor(vendor.trends.satisfaction)}`}>
                      Excellent
                    </span>
                  </div>
                </div>
              </div>

              {/* Detailed Performance Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg border border-blue-400/20">
                  <h5 className="text-white/80 font-medium mb-2">Job Performance</h5>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/60">Total Jobs:</span>
                      <span className="text-white font-medium">{vendor.total_jobs}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/60">Avg Job Value:</span>
                      <span className="text-white font-medium">${vendor.average_job_value.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/60">Cost per Job:</span>
                      <span className="text-white font-medium">${vendor.cost_per_job.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-gradient-to-r from-green-600/20 to-blue-600/20 rounded-lg border border-green-400/20">
                  <h5 className="text-white/80 font-medium mb-2">Financial Health</h5>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/60">Revenue Growth:</span>
                      <span className="text-green-400 font-medium">+{vendor.revenue_growth_rate}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/60">Profit Margin:</span>
                      <span className="text-white font-medium">{vendor.profit_margin}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/60">Market Share:</span>
                      <span className="text-white font-medium">{vendor.market_share_percentage}%</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg border border-purple-400/20">
                  <h5 className="text-white/80 font-medium mb-2">Operational Excellence</h5>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/60">Efficiency Score:</span>
                      <span className="text-white font-medium">{vendor.efficiency_score}/10</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/60">Customer Rating:</span>
                      <span className="text-white font-medium">{vendor.customer_satisfaction_impact}/5</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/60">Performance Grade:</span>
                      <span className="text-white font-medium">{vendor.performance_grade}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                  View Detailed Analytics
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Optimization Suggestions
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Benchmarking
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default VendorEconomicPerformance;