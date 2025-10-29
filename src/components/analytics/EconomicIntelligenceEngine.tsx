import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  DollarSign, 
  TrendingUp, 
  Target,
  BarChart3,
  PieChart,
  Activity,
  Lightbulb,
  Calculator
} from 'lucide-react';
import DynamicPricingAnalytics from './DynamicPricingAnalytics';
import ProfitOptimizationEngine from './ProfitOptimizationEngine';
import MarketIntelligenceDashboard from './MarketIntelligenceDashboard';
import VendorEconomicPerformance from './VendorEconomicPerformance';
import CostOptimizationRecommendations from './CostOptimizationRecommendations';

const EconomicIntelligenceEngine: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('pricing');

  // Mock economic metrics
  const economicMetrics = {
    totalRevenue: 2840000,
    profitMargin: 18.5,
    costSavings: 156000,
    marketGrowth: 12.3,
    optimizationOpportunities: 23
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Economic Intelligence Engine
          </CardTitle>
          <p className="text-white/60">
            AI-powered pricing optimization, profit maximization, and market intelligence
          </p>
        </CardHeader>
      </Card>

      {/* Key Economic Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Total Revenue</p>
                <p className="text-2xl font-bold text-white">${(economicMetrics.totalRevenue / 1000000).toFixed(1)}M</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 text-sm">+{economicMetrics.marketGrowth}%</span>
                </div>
              </div>
              <DollarSign className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Profit Margin</p>
                <p className="text-2xl font-bold text-white">{economicMetrics.profitMargin}%</p>
                <div className="flex items-center gap-1 mt-1">
                  <Target className="h-4 w-4 text-blue-400" />
                  <span className="text-blue-400 text-sm">Optimized</span>
                </div>
              </div>
              <PieChart className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Cost Savings</p>
                <p className="text-2xl font-bold text-white">${(economicMetrics.costSavings / 1000).toFixed(0)}K</p>
                <div className="flex items-center gap-1 mt-1">
                  <Calculator className="h-4 w-4 text-purple-400" />
                  <span className="text-purple-400 text-sm">This Quarter</span>
                </div>
              </div>
              <Calculator className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Market Growth</p>
                <p className="text-2xl font-bold text-white">{economicMetrics.marketGrowth}%</p>
                <div className="flex items-center gap-1 mt-1">
                  <BarChart3 className="h-4 w-4 text-orange-400" />
                  <span className="text-orange-400 text-sm">YoY</span>
                </div>
              </div>
              <TrendingUp className="h-8 w-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Opportunities</p>
                <p className="text-2xl font-bold text-white">{economicMetrics.optimizationOpportunities}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Lightbulb className="h-4 w-4 text-yellow-400" />
                  <span className="text-yellow-400 text-sm">Active</span>
                </div>
              </div>
              <Lightbulb className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Economic Intelligence Tabs */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-5 bg-white/10">
              <TabsTrigger value="pricing" className="data-[state=active]:bg-green-600">
                <DollarSign className="h-4 w-4 mr-2" />
                Dynamic Pricing
              </TabsTrigger>
              <TabsTrigger value="profit" className="data-[state=active]:bg-blue-600">
                <Target className="h-4 w-4 mr-2" />
                Profit Optimization
              </TabsTrigger>
              <TabsTrigger value="market" className="data-[state=active]:bg-purple-600">
                <BarChart3 className="h-4 w-4 mr-2" />
                Market Intelligence
              </TabsTrigger>
              <TabsTrigger value="performance" className="data-[state=active]:bg-orange-600">
                <Activity className="h-4 w-4 mr-2" />
                Economic Performance
              </TabsTrigger>
              <TabsTrigger value="recommendations" className="data-[state=active]:bg-yellow-600">
                <Lightbulb className="h-4 w-4 mr-2" />
                Cost Optimization
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pricing" className="mt-6">
              <DynamicPricingAnalytics />
            </TabsContent>

            <TabsContent value="profit" className="mt-6">
              <ProfitOptimizationEngine />
            </TabsContent>

            <TabsContent value="market" className="mt-6">
              <MarketIntelligenceDashboard />
            </TabsContent>

            <TabsContent value="performance" className="mt-6">
              <VendorEconomicPerformance />
            </TabsContent>

            <TabsContent value="recommendations" className="mt-6">
              <CostOptimizationRecommendations />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default EconomicIntelligenceEngine;