import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Target,
  Users,
  Activity,
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';

const DynamicPricingAnalytics: React.FC = () => {
  const [pricingData, setPricingData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock dynamic pricing data
    const mockPricing = [
      {
        id: '1',
        service_type: 'HVAC Repair',
        market_rate: 150,
        recommended_rate: 165,
        profit_margin_percentage: 22.5,
        demand_score: 8.5,
        competition_factor: 0.8,
        seasonal_adjustment: 1.15,
        pricing_confidence: 0.92,
        trend: 'up',
        potential_increase: 15
      },
      {
        id: '2',
        service_type: 'Plumbing Emergency',
        market_rate: 180,
        recommended_rate: 195,
        profit_margin_percentage: 28.0,
        demand_score: 9.2,
        competition_factor: 0.6,
        seasonal_adjustment: 1.0,
        pricing_confidence: 0.88,
        trend: 'up',
        potential_increase: 15
      },
      {
        id: '3',
        service_type: 'Electrical Maintenance',
        market_rate: 120,
        recommended_rate: 115,
        profit_margin_percentage: 18.5,
        demand_score: 6.8,
        competition_factor: 1.2,
        seasonal_adjustment: 0.95,
        pricing_confidence: 0.75,
        trend: 'down',
        potential_increase: -5
      },
      {
        id: '4',
        service_type: 'Landscaping',
        market_rate: 85,
        recommended_rate: 92,
        profit_margin_percentage: 25.0,
        demand_score: 7.5,
        competition_factor: 0.9,
        seasonal_adjustment: 1.25,
        pricing_confidence: 0.95,
        trend: 'up',
        potential_increase: 7
      }
    ];

    setPricingData(mockPricing);
    setLoading(false);
  }, []);

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? <TrendingUp className="h-4 w-4 text-green-400" /> : <TrendingDown className="h-4 w-4 text-red-400" />;
  };

  const getTrendColor = (trend: string) => {
    return trend === 'up' ? 'border-green-400 text-green-400' : 'border-red-400 text-red-400';
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return 'text-green-400';
    if (confidence >= 0.7) return 'text-yellow-400';
    return 'text-red-400';
  };

  const summaryStats = {
    avgRecommendedIncrease: pricingData.reduce((acc, item) => acc + item.potential_increase, 0) / pricingData.length,
    highConfidenceRecommendations: pricingData.filter(item => item.pricing_confidence >= 0.9).length,
    totalPotentialRevenue: pricingData.reduce((acc, item) => acc + (item.potential_increase * 50), 0) // Assuming 50 jobs per service type per month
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
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Price Increase</p>
                <p className="text-white font-semibold">${summaryStats.avgRecommendedIncrease.toFixed(0)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">High Confidence</p>
                <p className="text-white font-semibold">{summaryStats.highConfidenceRecommendations}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Monthly Revenue Impact</p>
                <p className="text-white font-semibold">${summaryStats.totalPotentialRevenue.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pricing Recommendations */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-white text-lg font-semibold">Dynamic Pricing Recommendations</h3>
          <Button className="bg-green-600 hover:bg-green-700">
            Apply All Recommendations
          </Button>
        </div>

        {pricingData.map((pricing) => (
          <Card key={pricing.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <DollarSign className="h-5 w-5 text-green-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{pricing.service_type}</h4>
                    <p className="text-white/70 text-sm">
                      Market Rate: ${pricing.market_rate}/hr → Recommended: ${pricing.recommended_rate}/hr
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getTrendColor(pricing.trend)}>
                    {getTrendIcon(pricing.trend)}
                    ${Math.abs(pricing.potential_increase)}
                  </Badge>
                  <Badge variant="outline" className={`border-blue-400 text-blue-400`}>
                    {(pricing.pricing_confidence * 100).toFixed(0)}% confidence
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">Profit Margin</span>
                  </div>
                  <p className="text-white font-semibold text-lg">{pricing.profit_margin_percentage}%</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="h-4 w-4 text-purple-400" />
                    <span className="text-white/80 text-sm">Demand Score</span>
                  </div>
                  <p className="text-white font-semibold text-lg">{pricing.demand_score}/10</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-orange-400" />
                    <span className="text-white/80 text-sm">Competition</span>
                  </div>
                  <p className="text-white font-semibold text-lg">{pricing.competition_factor}x</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-cyan-400" />
                    <span className="text-white/80 text-sm">Seasonal</span>
                  </div>
                  <p className="text-white font-semibold text-lg">{pricing.seasonal_adjustment}x</p>
                </div>
              </div>

              {/* AI Insights */}
              <div className="mt-4 p-3 bg-white/5 rounded-lg">
                <h5 className="text-white/80 font-medium mb-2 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-yellow-400" />
                  AI Pricing Insights
                </h5>
                <div className="space-y-1 text-sm">
                  {pricing.demand_score > 8 && (
                    <p className="text-green-400">• High demand detected - optimal time for price increase</p>
                  )}
                  {pricing.competition_factor < 1 && (
                    <p className="text-blue-400">• Low competition allows for premium pricing</p>
                  )}
                  {pricing.seasonal_adjustment > 1.1 && (
                    <p className="text-purple-400">• Seasonal demand boost justifies higher rates</p>
                  )}
                  {pricing.pricing_confidence < 0.8 && (
                    <p className="text-yellow-400">• Market volatility detected - monitor closely</p>
                  )}
                </div>
              </div>

              <div className="flex gap-3 mt-4 pt-4 border-t border-white/10">
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  Apply Recommendation
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  View Analysis
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Custom Pricing
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DynamicPricingAnalytics;