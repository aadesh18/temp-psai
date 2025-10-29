import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  MapPin,
  Users,
  DollarSign,
  Activity,
  AlertTriangle,
  Eye,
  Calendar
} from 'lucide-react';

const MarketIntelligenceDashboard: React.FC = () => {
  const [marketData, setMarketData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock market intelligence data
    const mockMarkets = [
      {
        id: '1',
        region: 'Downtown Metro',
        service_category: 'HVAC Services',
        market_size_estimate: 2500000,
        average_pricing: 145,
        demand_trends: {
          current_month: 15,
          quarter: 8.5,
          year: 12.3
        },
        seasonal_patterns: {
          peak_season: 'Summer',
          peak_multiplier: 1.4,
          low_season: 'Fall',
          low_multiplier: 0.7
        },
        competition_analysis: {
          total_competitors: 23,
          market_saturation: 'medium',
          avg_rating: 4.2,
          pricing_pressure: 'low'
        },
        confidence_level: 0.91
      },
      {
        id: '2',
        region: 'Suburban West',
        service_category: 'Plumbing Services',
        market_size_estimate: 1800000,
        average_pricing: 125,
        demand_trends: {
          current_month: 22,
          quarter: 18.7,
          year: 15.8
        },
        seasonal_patterns: {
          peak_season: 'Winter',
          peak_multiplier: 1.6,
          low_season: 'Summer',
          low_multiplier: 0.8
        },
        competition_analysis: {
          total_competitors: 18,
          market_saturation: 'low',
          avg_rating: 3.9,
          pricing_pressure: 'very_low'
        },
        confidence_level: 0.87
      },
      {
        id: '3',
        region: 'Industrial District',
        service_category: 'Electrical Services',
        market_size_estimate: 3200000,
        average_pricing: 165,
        demand_trends: {
          current_month: -5,
          quarter: 2.1,
          year: 7.8
        },
        seasonal_patterns: {
          peak_season: 'Spring',
          peak_multiplier: 1.2,
          low_season: 'Winter',
          low_multiplier: 0.9
        },
        competition_analysis: {
          total_competitors: 31,
          market_saturation: 'high',
          avg_rating: 4.5,
          pricing_pressure: 'high'
        },
        confidence_level: 0.94
      }
    ];

    setMarketData(mockMarkets);
    setLoading(false);
  }, []);

  const getTrendIcon = (value: number) => {
    return value >= 0 ? <TrendingUp className="h-4 w-4 text-green-400" /> : <TrendingDown className="h-4 w-4 text-red-400" />;
  };

  const getTrendColor = (value: number) => {
    return value >= 0 ? 'text-green-400' : 'text-red-400';
  };

  const getSaturationColor = (saturation: string) => {
    switch (saturation) {
      case 'low': return 'border-green-400 text-green-400';
      case 'medium': return 'border-yellow-400 text-yellow-400';
      case 'high': return 'border-red-400 text-red-400';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  const marketSummary = {
    totalMarketSize: marketData.reduce((acc, market) => acc + market.market_size_estimate, 0),
    avgGrowth: marketData.reduce((acc, market) => acc + market.demand_trends.year, 0) / marketData.length,
    bestOpportunity: marketData.find(m => m.competition_analysis.market_saturation === 'low'),
    avgConfidence: marketData.reduce((acc, market) => acc + market.confidence_level, 0) / marketData.length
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
              <BarChart3 className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">Total Market Size</p>
                <p className="text-white font-semibold">${(marketSummary.totalMarketSize / 1000000).toFixed(1)}M</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Growth Rate</p>
                <p className="text-white font-semibold">{marketSummary.avgGrowth.toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-purple-400" />
              <div>
                <p className="text-white/60 text-sm">Best Opportunity</p>
                <p className="text-white font-semibold">{marketSummary.bestOpportunity?.region}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-orange-400" />
              <div>
                <p className="text-white/60 text-sm">Data Confidence</p>
                <p className="text-white font-semibold">{(marketSummary.avgConfidence * 100).toFixed(0)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Market Intelligence Cards */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-white text-lg font-semibold">Market Intelligence Analysis</h3>
          <Button className="bg-purple-600 hover:bg-purple-700">
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>

        {marketData.map((market) => (
          <Card key={market.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <MapPin className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{market.region}</h4>
                    <p className="text-white/70 text-sm">{market.service_category}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-blue-400 text-blue-400">
                    ${(market.market_size_estimate / 1000000).toFixed(1)}M market
                  </Badge>
                  <Badge variant="outline" className={getSaturationColor(market.competition_analysis.market_saturation)}>
                    {market.competition_analysis.market_saturation} saturation
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Demand Trends */}
                <div className="space-y-3">
                  <h5 className="text-white/80 font-medium">Demand Trends</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">This Month</span>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(market.demand_trends.current_month)}
                        <span className={`font-medium text-sm ${getTrendColor(market.demand_trends.current_month)}`}>
                          {Math.abs(market.demand_trends.current_month)}%
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">This Quarter</span>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(market.demand_trends.quarter)}
                        <span className={`font-medium text-sm ${getTrendColor(market.demand_trends.quarter)}`}>
                          {Math.abs(market.demand_trends.quarter)}%
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">This Year</span>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(market.demand_trends.year)}
                        <span className={`font-medium text-sm ${getTrendColor(market.demand_trends.year)}`}>
                          {Math.abs(market.demand_trends.year)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Competition Analysis */}
                <div className="space-y-3">
                  <h5 className="text-white/80 font-medium">Competition</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">Competitors</span>
                      <span className="text-white font-medium">{market.competition_analysis.total_competitors}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">Avg Rating</span>
                      <span className="text-white font-medium">{market.competition_analysis.avg_rating}/5</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">Price Pressure</span>
                      <Badge variant="outline" className="border-white/20 text-white text-xs">
                        {market.competition_analysis.pricing_pressure.replace('_', ' ')}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Seasonal Patterns */}
                <div className="space-y-3">
                  <h5 className="text-white/80 font-medium">Seasonal Patterns</h5>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">Peak Season</span>
                      <span className="text-white font-medium">{market.seasonal_patterns.peak_season}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">Peak Multiplier</span>
                      <span className="text-green-400 font-medium">{market.seasonal_patterns.peak_multiplier}x</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">Low Season</span>
                      <span className="text-white font-medium">{market.seasonal_patterns.low_season}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Market Opportunities */}
              <div className="mt-4 p-3 bg-white/5 rounded-lg">
                <h5 className="text-white/80 font-medium mb-2 flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-400" />
                  Market Opportunities
                </h5>
                <div className="space-y-1 text-sm">
                  {market.competition_analysis.market_saturation === 'low' && (
                    <p className="text-green-400">• Low competition - excellent expansion opportunity</p>
                  )}
                  {market.demand_trends.current_month > 15 && (
                    <p className="text-blue-400">• High current demand - prime time for market entry</p>
                  )}
                  {market.competition_analysis.pricing_pressure === 'low' || market.competition_analysis.pricing_pressure === 'very_low' && (
                    <p className="text-purple-400">• Low pricing pressure allows premium rates</p>
                  )}
                  {market.average_pricing < 140 && (
                    <p className="text-yellow-400">• Below-average pricing suggests room for optimization</p>
                  )}
                </div>
              </div>

              <div className="flex gap-3 mt-4 pt-4 border-t border-white/10">
                <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                  Analyze Opportunity
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Competitive Analysis
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Pricing Strategy
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MarketIntelligenceDashboard;