import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  Award,
  Target,
  Clock,
  Star,
  DollarSign,
  Zap,
  BarChart3,
  Users,
  CheckCircle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import InSITE22Logo from '@/components/ui/insite22-logo';

interface VendorPerformanceData {
  id: string;
  name: string;
  inSITE22Score: number;
  profitOptimization: number;
  responseTime: number;
  customerSatisfaction: number;
  costEfficiency: number;
  recommendations: string[];
  trend: 'improving' | 'declining' | 'stable';
}

interface PerformanceMetric {
  metric: string;
  current: number;
  target: number;
  industry: number;
}

const VendorPerformanceOptimizer: React.FC = () => {
  const [vendors, setVendors] = useState<VendorPerformanceData[]>([]);
  const [performanceMetrics, setPerformanceMetrics] = useState<PerformanceMetric[]>([]);
  const [selectedVendor, setSelectedVendor] = useState<string | null>(null);

  useEffect(() => {
    // Generate mock vendor performance data
    const mockVendors: VendorPerformanceData[] = [
      {
        id: '1',
        name: 'AquaFix Pro Solutions',
        inSITE22Score: 94.3,
        profitOptimization: 87.2,
        responseTime: 8.2,
        customerSatisfaction: 96.1,
        costEfficiency: 91.5,
        recommendations: [
          'Increase service capacity during peak hours',
          'Implement advanced diagnostic tools',
          'Expand service territory coverage'
        ],
        trend: 'improving'
      },
      {
        id: '2',
        name: 'Elite HVAC Services',
        inSITE22Score: 89.7,
        profitOptimization: 78.4,
        responseTime: 12.4,
        customerSatisfaction: 92.3,
        costEfficiency: 85.7,
        recommendations: [
          'Optimize routing algorithms',
          'Invest in predictive maintenance tools',
          'Enhance customer communication protocols'
        ],
        trend: 'stable'
      },
      {
        id: '3',
        name: 'Guardian Electrical Corp',
        inSITE22Score: 91.2,
        profitOptimization: 82.6,
        responseTime: 10.8,
        customerSatisfaction: 94.5,
        costEfficiency: 88.9,
        recommendations: [
          'Expand emergency response capabilities',
          'Implement IoT monitoring systems',
          'Develop specialized training programs'
        ],
        trend: 'improving'
      }
    ];

    setVendors(mockVendors);

    // Generate performance metrics
    const mockMetrics: PerformanceMetric[] = [
      { metric: 'Response Time', current: 10.5, target: 8.0, industry: 15.2 },
      { metric: 'Customer Satisfaction', current: 94.3, target: 95.0, industry: 87.5 },
      { metric: 'Cost Efficiency', current: 88.7, target: 90.0, industry: 82.1 },
      { metric: 'Quality Score', current: 92.1, target: 95.0, industry: 85.8 },
      { metric: 'Availability', current: 89.4, target: 92.0, industry: 78.3 }
    ];

    setPerformanceMetrics(mockMetrics);
  }, []);

  const getRadarData = (vendor: VendorPerformanceData) => [
    { subject: 'Response Time', A: (30 - vendor.responseTime) * 3, fullMark: 100 },
    { subject: 'Satisfaction', A: vendor.customerSatisfaction, fullMark: 100 },
    { subject: 'Cost Efficiency', A: vendor.costEfficiency, fullMark: 100 },
    { subject: 'inSITE22™', A: vendor.inSITE22Score, fullMark: 100 },
    { subject: 'Profit Opt.', A: vendor.profitOptimization, fullMark: 100 }
  ];

  const handleOptimizeVendor = (vendorId: string) => {
    console.log('Optimizing vendor:', vendorId);
    // Implementation for vendor optimization
  };

  const handleViewDetails = (vendorId: string) => {
    setSelectedVendor(vendorId);
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving': return <TrendingUp className="h-4 w-4 text-green-400" />;
      case 'declining': return <TrendingUp className="h-4 w-4 text-red-400 rotate-180" />;
      default: return <Target className="h-4 w-4 text-gray-400" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'improving': return 'text-green-400';
      case 'declining': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-blue-500/10 border-blue-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Award className="h-8 w-8 text-blue-400" />
              <div>
                <p className="text-sm text-blue-300">Top Performers</p>
                <p className="text-lg font-bold text-blue-400">
                  {vendors.filter(v => v.inSITE22Score > 90).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-500/10 border-green-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-green-400" />
              <div>
                <p className="text-sm text-green-300">Improving</p>
                <p className="text-lg font-bold text-green-400">
                  {vendors.filter(v => v.trend === 'improving').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-purple-500/10 border-purple-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <InSITE22Logo size="sm" />
              <div>
                <p className="text-sm text-purple-300">Avg inSITE22™</p>
                <p className="text-lg font-bold text-purple-400">
                  {(vendors.reduce((sum, v) => sum + v.inSITE22Score, 0) / vendors.length).toFixed(1)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-500/10 border-orange-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-orange-400" />
              <div>
                <p className="text-sm text-orange-300">Avg Response</p>
                <p className="text-lg font-bold text-orange-400">
                  {(vendors.reduce((sum, v) => sum + v.responseTime, 0) / vendors.length).toFixed(1)}m
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-yellow-500/10 border-yellow-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <DollarSign className="h-8 w-8 text-yellow-400" />
              <div>
                <p className="text-sm text-yellow-300">Profit Opt</p>
                <p className="text-lg font-bold text-yellow-400">
                  {(vendors.reduce((sum, v) => sum + v.profitOptimization, 0) / vendors.length).toFixed(1)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-400" />
            Performance Benchmarking
          </CardTitle>
          <p className="text-muted-foreground">
            Vendor performance vs targets and industry standards
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceMetrics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="metric" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="current" fill="#3b82f6" name="Current" />
                <Bar dataKey="target" fill="#10b981" name="Target" />
                <Bar dataKey="industry" fill="#6b7280" name="Industry Avg" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Vendor Performance Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {vendors.map((vendor) => (
          <Card key={vendor.id} className="border-l-4 border-l-blue-500">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-xl">{vendor.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    {getTrendIcon(vendor.trend)}
                    <span className={`text-sm capitalize ${getTrendColor(vendor.trend)}`}>
                      {vendor.trend}
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleViewDetails(vendor.id)}
                    variant="outline"
                    size="sm"
                  >
                    Details
                  </Button>
                  <Button
                    onClick={() => handleOptimizeVendor(vendor.id)}
                    className="bg-blue-600 hover:bg-blue-700"
                    size="sm"
                  >
                    <Zap className="h-4 w-4 mr-1" />
                    Optimize
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Performance Metrics */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm flex items-center gap-1">
                        <InSITE22Logo size="sm" />
                        inSITE22™ Score
                      </span>
                      <span className="text-sm font-semibold">{vendor.inSITE22Score}</span>
                    </div>
                    <Progress value={vendor.inSITE22Score} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm">Customer Satisfaction</span>
                      <span className="text-sm font-semibold">{vendor.customerSatisfaction}%</span>
                    </div>
                    <Progress value={vendor.customerSatisfaction} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm">Cost Efficiency</span>
                      <span className="text-sm font-semibold">{vendor.costEfficiency}%</span>
                    </div>
                    <Progress value={vendor.costEfficiency} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm">Profit Optimization</span>
                      <span className="text-sm font-semibold">{vendor.profitOptimization}%</span>
                    </div>
                    <Progress value={vendor.profitOptimization} className="h-2" />
                  </div>
                </div>

                {/* Radar Chart */}
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={getRadarData(vendor)}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" className="text-xs" />
                      <PolarRadiusAxis 
                        angle={0} 
                        domain={[0, 100]} 
                        className="text-xs"
                      />
                      <Radar
                        name={vendor.name}
                        dataKey="A"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.3}
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* AI Recommendations */}
              <div className="mt-4 pt-4 border-t">
                <p className="text-sm font-medium text-muted-foreground mb-2">AI Optimization Recommendations:</p>
                <ul className="space-y-1">
                  {vendor.recommendations.map((rec, idx) => (
                    <li key={idx} className="text-sm flex items-start gap-2">
                      <CheckCircle className="h-3 w-3 text-green-400 mt-0.5 flex-shrink-0" />
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default VendorPerformanceOptimizer;