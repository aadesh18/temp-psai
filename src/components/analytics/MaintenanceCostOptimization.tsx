import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  DollarSign, 
  TrendingUp,
  TrendingDown,
  PieChart,
  BarChart3,
  Calendar,
  Target,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

const MaintenanceCostOptimization: React.FC = () => {
  const [costData, setCostData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for cost optimization
    const mockCostData = {
      currentPeriod: {
        totalCost: 45600,
        predictedNextPeriod: 38200,
        savings: 7400,
        roi: 340
      },
      optimization: {
        preventiveVsCorrective: {
          current: { preventive: 35, corrective: 65 },
          optimized: { preventive: 70, corrective: 30 },
          savings: 12500
        },
        vendorOptimization: {
          currentVendors: 8,
          recommendedVendors: 5,
          costReduction: 15,
          qualityImprovement: 8
        },
        seasonalOptimization: {
          q1: { current: 12000, optimized: 9500 },
          q2: { current: 8500, optimized: 7200 },
          q3: { current: 15000, optimized: 11800 },
          q4: { current: 10100, optimized: 9700 }
        }
      },
      equipmentBreakdown: [
        { type: 'HVAC', current: 18500, optimized: 14200, percentage: 32 },
        { type: 'Plumbing', current: 12300, optimized: 10100, percentage: 27 },
        { type: 'Electrical', current: 8900, optimized: 7500, percentage: 20 },
        { type: 'Structural', current: 5900, optimized: 5400, percentage: 13 },
        { type: 'Other', current: 4200, optimized: 3800, percentage: 8 }
      ],
      opportunities: [
        {
          title: 'Preventive Maintenance Scheduling',
          description: 'Shift from reactive to preventive maintenance',
          savings: 12500,
          implementation: 'immediate',
          roi: 420,
          effort: 'medium'
        },
        {
          title: 'Vendor Consolidation',
          description: 'Reduce vendor count and negotiate better rates',
          savings: 8200,
          implementation: '2-3 months',
          roi: 280,
          effort: 'high'
        },
        {
          title: 'Seasonal Resource Planning',
          description: 'Optimize resource allocation based on seasonal patterns',
          savings: 5600,
          implementation: '1 month',
          roi: 190,
          effort: 'low'
        }
      ]
    };

    setCostData(mockCostData);
    setLoading(false);
  }, []);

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
            <DollarSign className="h-5 w-5" />
            Maintenance Cost Optimization
          </CardTitle>
          <p className="text-white/60">
            AI-powered cost analysis and optimization recommendations for maximum ROI
          </p>
        </CardHeader>
      </Card>

      {/* Cost Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Current Period Cost</p>
                <p className="text-2xl font-bold text-white">${costData.currentPeriod.totalCost.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Predicted Next Period</p>
                <p className="text-2xl font-bold text-white">${costData.currentPeriod.predictedNextPeriod.toLocaleString()}</p>
                <div className="flex items-center gap-1 mt-1">
                  <ArrowDownRight className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 text-sm">16% reduction</span>
                </div>
              </div>
              <TrendingDown className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Potential Savings</p>
                <p className="text-2xl font-bold text-white">${costData.currentPeriod.savings.toLocaleString()}</p>
                <p className="text-green-400 text-sm">Monthly savings</p>
              </div>
              <Target className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">ROI</p>
                <p className="text-2xl font-bold text-white">{costData.currentPeriod.roi}%</p>
                <p className="text-purple-400 text-sm">Return on investment</p>
              </div>
              <ArrowUpRight className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Equipment Cost Breakdown */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <PieChart className="h-5 w-5" />
            Equipment Cost Breakdown & Optimization
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {costData.equipmentBreakdown.map((item: any, index: number) => (
              <div key={index} className="p-4 bg-white/5 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <h4 className="text-white font-medium">{item.type}</h4>
                    <Badge variant="outline" className="border-white/20 text-white">
                      {item.percentage}% of total
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-white/60 text-sm">Potential Savings</p>
                    <p className="text-green-400 font-medium">
                      ${(item.current - item.optimized).toLocaleString()}
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-white/60 text-sm">Current Cost</p>
                    <p className="text-white font-semibold">${item.current.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Optimized Cost</p>
                    <p className="text-green-400 font-semibold">${item.optimized.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Optimization Opportunities */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Target className="h-5 w-5" />
            Top Optimization Opportunities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {costData.opportunities.map((opportunity: any, index: number) => (
              <div key={index} className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-white font-medium mb-1">{opportunity.title}</h4>
                    <p className="text-white/70 text-sm">{opportunity.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-green-400 font-bold text-lg">
                      ${opportunity.savings.toLocaleString()}
                    </p>
                    <p className="text-white/60 text-xs">annual savings</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-white/60 text-sm">Implementation</p>
                    <Badge 
                      variant="outline" 
                      className={
                        opportunity.implementation === 'immediate' 
                          ? 'border-green-400 text-green-400'
                          : 'border-yellow-400 text-yellow-400'
                      }
                    >
                      {opportunity.implementation}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">ROI</p>
                    <p className="text-purple-400 font-medium">{opportunity.roi}%</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Effort Level</p>
                    <Badge 
                      variant="outline" 
                      className={
                        opportunity.effort === 'low' 
                          ? 'border-green-400 text-green-400'
                          : opportunity.effort === 'medium'
                          ? 'border-yellow-400 text-yellow-400'
                          : 'border-red-400 text-red-400'
                      }
                    >
                      {opportunity.effort}
                    </Badge>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Implement Plan
                  </Button>
                  <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Preventive vs Corrective Analysis */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Preventive vs Corrective Maintenance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-white/5 rounded-lg">
              <h4 className="text-white font-medium mb-3">Current Distribution</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-white/70 text-sm">Preventive</span>
                    <span className="text-white text-sm">{costData.optimization.preventiveVsCorrective.current.preventive}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div 
                      className="bg-green-400 h-2 rounded-full" 
                      style={{ width: `${costData.optimization.preventiveVsCorrective.current.preventive}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-white/70 text-sm">Corrective</span>
                    <span className="text-white text-sm">{costData.optimization.preventiveVsCorrective.current.corrective}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div 
                      className="bg-red-400 h-2 rounded-full" 
                      style={{ width: `${costData.optimization.preventiveVsCorrective.current.corrective}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <h4 className="text-white font-medium mb-3">Optimized Distribution</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-white/70 text-sm">Preventive</span>
                    <span className="text-white text-sm">{costData.optimization.preventiveVsCorrective.optimized.preventive}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div 
                      className="bg-green-400 h-2 rounded-full" 
                      style={{ width: `${costData.optimization.preventiveVsCorrective.optimized.preventive}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-white/70 text-sm">Corrective</span>
                    <span className="text-white text-sm">{costData.optimization.preventiveVsCorrective.optimized.corrective}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div 
                      className="bg-red-400 h-2 rounded-full" 
                      style={{ width: `${costData.optimization.preventiveVsCorrective.optimized.corrective}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 bg-green-600/20 border border-green-400/30 rounded-lg">
                <p className="text-green-200 font-medium">
                  Potential Savings: ${costData.optimization.preventiveVsCorrective.savings.toLocaleString()}
                </p>
                <p className="text-green-300/80 text-sm">Annual savings from optimization</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MaintenanceCostOptimization;