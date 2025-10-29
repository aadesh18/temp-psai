
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  Target, 
  ArrowLeft,
  Download,
  Calendar,
  AlertTriangle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SmartAnalytics = () => {
  const navigate = useNavigate();

  const kpis = [
    { label: 'Cost Savings YTD', value: '$47.2K', change: '+23%', color: 'text-green-600' },
    { label: 'Response Time', value: '18 min', change: '-15%', color: 'text-blue-600' },
    { label: 'Tenant Satisfaction', value: '94.2%', change: '+8%', color: 'text-purple-600' },
    { label: 'First-Time Fix Rate', value: '87%', change: '+12%', color: 'text-orange-600' }
  ];

  const costAnalysis = [
    { category: 'Preventive Maintenance', budget: 25000, spent: 18500, projected: 22000 },
    { category: 'Emergency Repairs', budget: 15000, spent: 8200, projected: 11000 },
    { category: 'Equipment Replacement', budget: 30000, spent: 22000, projected: 28000 },
    { category: 'Vendor Services', budget: 20000, spent: 16800, projected: 19200 }
  ];

  const equipmentInsights = [
    { system: 'HVAC Systems', health: 92, trend: 'improving', nextMaintenance: '2 weeks' },
    { system: 'Elevators', health: 88, trend: 'stable', nextMaintenance: '1 month' },
    { system: 'Plumbing', health: 85, trend: 'declining', nextMaintenance: '3 days' },
    { system: 'Electrical', health: 94, trend: 'improving', nextMaintenance: '3 weeks' }
  ];

  const getHealthColor = (health: number) => {
    if (health >= 90) return 'text-green-600';
    if (health >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'improving': return 'text-green-600';
      case 'declining': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="outline" 
            onClick={() => navigate('/maintenance')}
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Hub
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <BarChart3 className="h-8 w-8" />
              Smart Analytics
            </h1>
            <p className="text-white/80">Advanced insights and performance optimization</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
            <Calendar className="h-4 w-4 mr-2" />
            Date Range
          </Button>
          <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => (
          <Card key={index} className="bg-white/95 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
                  <p className="text-2xl font-bold">{kpi.value}</p>
                  <p className={`text-xs flex items-center gap-1 ${kpi.color}`}>
                    <TrendingUp className="h-3 w-3" />
                    {kpi.change}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              Cost Analysis & Budget Tracking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {costAnalysis.map((item, index) => {
                const spentPercentage = (item.spent / item.budget) * 100;
                const projectedPercentage = (item.projected / item.budget) * 100;
                
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{item.category}</span>
                      <div className="text-right">
                        <div className="text-sm font-medium">${item.spent.toLocaleString()} / ${item.budget.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">Projected: ${item.projected.toLocaleString()}</div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full relative"
                        style={{ width: `${Math.min(spentPercentage, 100)}%` }}
                      >
                        <div 
                          className="absolute top-0 bg-blue-400 h-2 rounded-full opacity-60"
                          style={{ 
                            width: `${Math.max(0, projectedPercentage - spentPercentage)}%`,
                            left: '100%'
                          }}
                        />
                      </div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{spentPercentage.toFixed(1)}% spent</span>
                      <span>{projectedPercentage.toFixed(1)}% projected</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Equipment Health */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-600" />
              Equipment Health Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {equipmentInsights.map((equipment, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium">{equipment.system}</span>
                    <Badge className={`${getHealthColor(equipment.health)}`}>
                      {equipment.health}% Health
                    </Badge>
                  </div>
                  
                  <div className="flex justify-between items-center mb-2">
                    <span className={`text-sm ${getTrendColor(equipment.trend)}`}>
                      Trend: {equipment.trend}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      Next: {equipment.nextMaintenance}
                    </span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        equipment.health >= 90 ? 'bg-green-500' :
                        equipment.health >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${equipment.health}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ROI Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-purple-600" />
            Return on Investment Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600 mb-2">312%</div>
              <div className="text-sm font-medium mb-1">Predictive Maintenance ROI</div>
              <div className="text-xs text-muted-foreground">vs. reactive maintenance</div>
            </div>
            
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">$2.4M</div>
              <div className="text-sm font-medium mb-1">Total Value Generated</div>
              <div className="text-xs text-muted-foreground">through efficiency improvements</div>
            </div>
            
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600 mb-2">67%</div>
              <div className="text-sm font-medium mb-1">Downtime Reduction</div>
              <div className="text-xs text-muted-foreground">compared to last year</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actionable Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-600" />
            AI-Generated Actionable Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                priority: 'high',
                insight: 'HVAC maintenance costs are 15% below budget. Consider scheduling additional preventive maintenance.',
                action: 'Schedule extra HVAC inspections',
                impact: 'Potential $8K savings in emergency repairs'
              },
              {
                priority: 'medium',
                insight: 'Vendor response times improved by 18% after implementing smart routing.',
                action: 'Expand smart routing to all vendors',
                impact: 'Additional 12% efficiency gain expected'
              },
              {
                priority: 'low',
                insight: 'Tenant satisfaction correlates strongly with first-contact resolution rates.',
                action: 'Focus on technician training',
                impact: 'Projected 5% satisfaction increase'
              }
            ].map((item, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Badge className={
                      item.priority === 'high' ? 'bg-red-100 text-red-800' :
                      item.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }>
                      {item.priority} priority
                    </Badge>
                  </div>
                  <Button size="sm" variant="outline">
                    Take Action
                  </Button>
                </div>
                
                <p className="text-sm mb-2">{item.insight}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground">
                  <div>
                    <span className="font-medium">Recommended Action:</span>
                    <p>{item.action}</p>
                  </div>
                  <div>
                    <span className="font-medium">Expected Impact:</span>
                    <p>{item.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SmartAnalytics;
