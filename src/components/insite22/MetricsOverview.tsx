import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Badge } from '@/components/ui/badge';

interface MetricsOverviewProps {
  timeframe: string;
  selectedVendorId?: string;
  selectedPropertyId?: string;
}

const MetricsOverview: React.FC<MetricsOverviewProps> = ({
  timeframe,
  selectedVendorId,
  selectedPropertyId
}) => {
  const performanceData = [
    { metric: 'Response Time', score: 89, benchmark: 85, trend: 'improving' },
    { metric: 'Resolution Time', score: 84, benchmark: 80, trend: 'stable' },
    { metric: 'Customer Satisfaction', score: 91, benchmark: 88, trend: 'improving' },
    { metric: 'First-Time Fix', score: 78, benchmark: 82, trend: 'declining' },
    { metric: 'Cost Efficiency', score: 86, benchmark: 80, trend: 'improving' },
    { metric: 'Communication', score: 82, benchmark: 85, trend: 'stable' }
  ];

  const trendData = [
    { month: 'Jan', performance: 81, satisfaction: 88 },
    { month: 'Feb', performance: 83, satisfaction: 89 },
    { month: 'Mar', performance: 85, satisfaction: 90 },
    { month: 'Apr', performance: 84, satisfaction: 87 },
    { month: 'May', performance: 87, satisfaction: 91 },
    { month: 'Jun', performance: 89, satisfaction: 92 }
  ];

  const categoryData = [
    { name: 'Restoration', value: 35, color: '#8884d8' },
    { name: 'HVAC', value: 25, color: '#82ca9d' },
    { name: 'Plumbing', value: 20, color: '#ffc658' },
    { name: 'Electrical', value: 15, color: '#ff7300' },
    { name: 'Other', value: 5, color: '#8dd1e1' }
  ];

  const getScoreColor = (score: number, benchmark: number) => {
    if (score >= benchmark) return 'text-green-600';
    if (score >= benchmark - 5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTrendBadge = (trend: string) => {
    switch (trend) {
      case 'improving': return <Badge className="bg-green-100 text-green-800">↗ Improving</Badge>;
      case 'declining': return <Badge className="bg-red-100 text-red-800">↘ Declining</Badge>;
      default: return <Badge className="bg-gray-100 text-gray-800">→ Stable</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance Metrics vs Benchmarks</CardTitle>
            <p className="text-sm text-muted-foreground">
              Current performance against established benchmarks (0-100 scale)
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {performanceData.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{item.metric}</span>
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold ${getScoreColor(item.score, item.benchmark)}`}>
                        {item.score}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        / {item.benchmark}
                      </span>
                      {getTrendBadge(item.trend)}
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        item.score >= item.benchmark ? 'bg-green-500' : 
                        item.score >= item.benchmark - 5 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance Trends</CardTitle>
            <p className="text-sm text-muted-foreground">
              6-month performance and satisfaction trends (0-100 scale)
            </p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[70, 100]} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="performance" 
                  stroke="#8884d8" 
                  strokeWidth={2}
                  name="Performance"
                />
                <Line 
                  type="monotone" 
                  dataKey="satisfaction" 
                  stroke="#82ca9d" 
                  strokeWidth={2}
                  name="Satisfaction"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Vendor Category Distribution</CardTitle>
            <p className="text-sm text-muted-foreground">
              Service requests by vendor category
            </p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: 'Restoration', value: 35, color: '#8884d8' },
                    { name: 'HVAC', value: 25, color: '#82ca9d' },
                    { name: 'Plumbing', value: 20, color: '#ffc658' },
                    { name: 'Electrical', value: 15, color: '#ff7300' },
                    { name: 'Other', value: 5, color: '#8dd1e1' }
                  ]}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({name, value}) => `${name}: ${value}%`}
                >
                  {[
                    { name: 'Restoration', value: 35, color: '#8884d8' },
                    { name: 'HVAC', value: 25, color: '#82ca9d' },
                    { name: 'Plumbing', value: 20, color: '#ffc658' },
                    { name: 'Electrical', value: 15, color: '#ff7300' },
                    { name: 'Other', value: 5, color: '#8dd1e1' }
                  ].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Key Performance Indicators</CardTitle>
            <p className="text-sm text-muted-foreground">
              Critical metrics summary for {timeframe} period
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-green-600">94</div>
                <div className="text-xs text-muted-foreground">First-Time Fix Rate</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-blue-600">23min</div>
                <div className="text-xs text-muted-foreground">Avg Response Time</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-purple-600">91</div>
                <div className="text-xs text-muted-foreground">Customer Satisfaction</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-orange-600">87</div>
                <div className="text-xs text-muted-foreground">Feedback Collection</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MetricsOverview;
