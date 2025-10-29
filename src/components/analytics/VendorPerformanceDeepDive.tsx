import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { VendorPerformancePattern } from '@/types/analytics';
import { 
  Users, 
  TrendingDown, 
  TrendingUp, 
  AlertTriangle, 
  DollarSign,
  Clock,
  Target,
  Eye,
  Filter,
  ArrowRight
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from 'recharts';

interface VendorPerformanceDeepDiveProps {
  vendorPatterns: VendorPerformancePattern[];
}

const VendorPerformanceDeepDive: React.FC<VendorPerformanceDeepDiveProps> = ({ vendorPatterns }) => {
  const [selectedVendor, setSelectedVendor] = useState<string | null>(null);
  const [filterBy, setFilterBy] = useState<'all' | 'critical' | 'action_required'>('all');

  // Process vendor data for analysis
  const processVendorData = () => {
    const vendorData = vendorPatterns.reduce((acc, pattern) => {
      if (!acc[pattern.vendor_id]) {
        acc[pattern.vendor_id] = {
          vendor_id: pattern.vendor_id,
          patterns: [],
          total_cost_impact: 0,
          total_incidents: 0,
          avg_impact_score: 0,
          performance_trend: 'stable',
          escalation_level: 0,
          action_required: false,
          pattern_types: new Set(),
        };
      }
      
      const vendor = acc[pattern.vendor_id];
      vendor.patterns.push(pattern);
      vendor.total_cost_impact += pattern.cost_impact;
      vendor.total_incidents += pattern.incident_count;
      vendor.escalation_level = Math.max(vendor.escalation_level, pattern.escalation_level);
      vendor.action_required = vendor.action_required || pattern.action_required;
      vendor.pattern_types.add(pattern.pattern_type);
      
      // Calculate weighted average impact score
      const totalWeight = vendor.patterns.reduce((sum, p) => sum + p.incident_count, 0);
      vendor.avg_impact_score = vendor.patterns.reduce((sum, p) => sum + (p.impact_score * p.incident_count), 0) / totalWeight;
      
      // Determine overall performance trend
      const criticalPatterns = vendor.patterns.filter(p => p.performance_trend === 'critical').length;
      const decliningPatterns = vendor.patterns.filter(p => p.performance_trend === 'declining').length;
      const improvingPatterns = vendor.patterns.filter(p => p.performance_trend === 'improving').length;
      
      if (criticalPatterns > 0) vendor.performance_trend = 'critical';
      else if (decliningPatterns > improvingPatterns) vendor.performance_trend = 'declining';
      else if (improvingPatterns > decliningPatterns) vendor.performance_trend = 'improving';
      else vendor.performance_trend = 'stable';
      
      return acc;
    }, {} as Record<string, any>);
    
    return Object.values(vendorData).sort((a: any, b: any) => b.total_cost_impact - a.total_cost_impact);
  };

  const vendorData = processVendorData();
  
  const filteredVendors = vendorData.filter(vendor => {
    if (filterBy === 'critical') return vendor.performance_trend === 'critical';
    if (filterBy === 'action_required') return vendor.action_required;
    return true;
  });

  // Pattern type distribution
  const patternTypeDistribution = vendorPatterns.reduce((acc, pattern) => {
    acc[pattern.pattern_type] = (acc[pattern.pattern_type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = Object.entries(patternTypeDistribution).map(([type, count]) => ({
    name: type.replace('_', ' '),
    value: count,
    color: getPatternTypeColor(type)
  }));

  // Performance trend over time (simulated)
  const generateTrendData = (vendor: any) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    return months.map((month, index) => ({
      month,
      impact_score: vendor.avg_impact_score * (1 + (Math.random() - 0.5) * 0.3),
      incidents: Math.floor(vendor.total_incidents / 6 * (1 + (Math.random() - 0.5) * 0.4)),
      cost: vendor.total_cost_impact / 6 * (1 + (Math.random() - 0.5) * 0.3),
    }));
  };

  function getPatternTypeColor(type: string): string {
    const colors = {
      'repeat_service': '#ef4444',
      'quality_decline': '#f97316',
      'response_time': '#eab308',
      'cost_escalation': '#8b5cf6',
      'failure_rate': '#06b6d4'
    };
    return colors[type as keyof typeof colors] || '#6b7280';
  }

  const getPerformanceColor = (trend: string) => {
    switch (trend) {
      case 'critical': return 'text-red-400 bg-red-500/10';
      case 'declining': return 'text-orange-400 bg-orange-500/10';
      case 'improving': return 'text-green-400 bg-green-500/10';
      default: return 'text-blue-400 bg-blue-500/10';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'critical': return <AlertTriangle className="h-4 w-4" />;
      case 'declining': return <TrendingDown className="h-4 w-4" />;
      case 'improving': return <TrendingUp className="h-4 w-4" />;
      default: return <Target className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Filter:</span>
        </div>
        <div className="flex gap-2">
          <Button
            variant={filterBy === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilterBy('all')}
          >
            All Vendors
          </Button>
          <Button
            variant={filterBy === 'critical' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilterBy('critical')}
          >
            Critical Issues
          </Button>
          <Button
            variant={filterBy === 'action_required' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilterBy('action_required')}
          >
            Action Required
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vendor List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Vendor Performance ({filteredVendors.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {filteredVendors.map((vendor) => (
                  <div
                    key={vendor.vendor_id}
                    className={`p-3 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                      selectedVendor === vendor.vendor_id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => setSelectedVendor(vendor.vendor_id)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">
                          Vendor {vendor.vendor_id.slice(-8)}
                        </span>
                        {vendor.action_required && (
                          <AlertTriangle className="h-4 w-4 text-red-400" />
                        )}
                      </div>
                      <Badge className={getPerformanceColor(vendor.performance_trend)}>
                        {getTrendIcon(vendor.performance_trend)}
                        <span className="ml-1 capitalize">{vendor.performance_trend}</span>
                      </Badge>
                    </div>
                    
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Impact Score:</span>
                        <span className="font-medium">{vendor.avg_impact_score.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Cost Impact:</span>
                        <span className="font-medium">${vendor.total_cost_impact.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Incidents:</span>
                        <span className="font-medium">{vendor.total_incidents}</span>
                      </div>
                    </div>
                    
                    <div className="mt-2">
                      <Progress value={vendor.avg_impact_score * 100} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Analysis */}
        <div className="lg:col-span-2">
          {selectedVendor ? (
            <VendorDetailView 
              vendor={vendorData.find(v => v.vendor_id === selectedVendor)} 
              generateTrendData={generateTrendData}
            />
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-96">
                <div className="text-center">
                  <Eye className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Select a vendor to view detailed analysis</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Pattern Type Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Pattern Type Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend and Stats */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Pattern Breakdown</h4>
              <div className="space-y-2">
                {pieData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-accent/20 rounded">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-sm font-medium capitalize">{item.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{item.value} patterns</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Vendor Detail Component
const VendorDetailView: React.FC<{ vendor: any; generateTrendData: (vendor: any) => any[] }> = ({ vendor, generateTrendData }) => {
  const trendData = generateTrendData(vendor);
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Vendor {vendor.vendor_id.slice(-8)} - Deep Dive
          </div>
          <Badge className={`${getPerformanceColor(vendor.performance_trend)}`}>
            {vendor.performance_trend}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="patterns">Patterns</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">{vendor.avg_impact_score.toFixed(2)}</div>
                <div className="text-sm text-muted-foreground">Avg Impact Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">${vendor.total_cost_impact.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Cost Impact</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">{vendor.total_incidents}</div>
                <div className="text-sm text-muted-foreground">Incidents</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground">{vendor.escalation_level}</div>
                <div className="text-sm text-muted-foreground">Escalation Level</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">Pattern Types</h4>
              <div className="flex flex-wrap gap-2">
                {Array.from(vendor.pattern_types).map((type: string) => (
                  <Badge key={type} variant="outline" className="capitalize">
                    {type.replace('_', ' ')}
                  </Badge>
                ))}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="trends" className="space-y-4">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="impact_score" stroke="#8884d8" name="Impact Score" />
                  <Line type="monotone" dataKey="incidents" stroke="#82ca9d" name="Incidents" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>
          
          <TabsContent value="patterns" className="space-y-4">
            <div className="space-y-3">
              {vendor.patterns.map((pattern: VendorPerformancePattern, index: number) => (
                <div key={pattern.id} className="p-3 bg-accent/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="capitalize">
                      {pattern.pattern_type.replace('_', ' ')}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {pattern.incident_count} incidents
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Impact Score: </span>
                      <span className="font-medium">{pattern.impact_score.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Cost Impact: </span>
                      <span className="font-medium">${pattern.cost_impact.toLocaleString()}</span>
                    </div>
                  </div>
                  {pattern.recommendation && (
                    <div className="mt-2 p-2 bg-blue-500/10 rounded text-sm">
                      <strong>Recommendation:</strong> {pattern.recommendation}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

// Helper function for performance color (moved outside component)
function getPerformanceColor(trend: string) {
  switch (trend) {
    case 'critical': return 'text-red-400 bg-red-500/10';
    case 'declining': return 'text-orange-400 bg-orange-500/10';
    case 'improving': return 'text-green-400 bg-green-500/10';
    default: return 'text-blue-400 bg-blue-500/10';
  }
}

export default VendorPerformanceDeepDive;