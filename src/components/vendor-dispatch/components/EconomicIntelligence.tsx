import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  BarChart3,
  Target,
  Zap,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface PricingRecommendation {
  id: string;
  vendorName: string;
  currentPrice: number;
  recommendedPrice: number;
  marketRate: number;
  savings: number;
  confidence: number;
  reasoning: string[];
}

interface MarketData {
  hour: string;
  demand: number;
  pricing: number;
  availability: number;
}

const EconomicIntelligence: React.FC = () => {
  const [pricingRecommendations, setPricingRecommendations] = useState<PricingRecommendation[]>([]);
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [totalSavings, setTotalSavings] = useState(127400);
  const [profitOptimization, setProfitOptimization] = useState(18.7);

  useEffect(() => {
    // Generate mock pricing recommendations
    const recommendations: PricingRecommendation[] = [
      {
        id: '1',
        vendorName: 'AquaFix Pro Solutions',
        currentPrice: 285,
        recommendedPrice: 245,
        marketRate: 295,
        savings: 40,
        confidence: 94.2,
        reasoning: [
          'Low current demand in area',
          'Vendor has immediate availability',
          'Historical pricing analysis shows 15% flexibility',
          'Competing vendors priced higher'
        ]
      },
      {
        id: '2',
        vendorName: 'Elite HVAC Services',
        currentPrice: 175,
        recommendedPrice: 195,
        marketRate: 210,
        savings: -20,
        confidence: 87.8,
        reasoning: [
          'High demand for HVAC in current weather',
          'Limited vendor availability',
          'Premium service justifies increase',
          'Market rate trending upward'
        ]
      },
      {
        id: '3',
        vendorName: 'Guardian Electrical Corp',
        currentPrice: 320,
        recommendedPrice: 275,
        marketRate: 340,
        savings: 45,
        confidence: 91.5,
        reasoning: [
          'Off-peak hours optimization',
          'Bulk work opportunity',
          'Long-term relationship discount',
          'Vendor capacity availability'
        ]
      }
    ];

    setPricingRecommendations(recommendations);

    // Generate mock market data
    const mockMarketData: MarketData[] = [
      { hour: '6AM', demand: 20, pricing: 85, availability: 95 },
      { hour: '8AM', demand: 65, pricing: 110, availability: 75 },
      { hour: '10AM', demand: 80, pricing: 125, availability: 60 },
      { hour: '12PM', demand: 90, pricing: 135, availability: 45 },
      { hour: '2PM', demand: 85, pricing: 130, availability: 50 },
      { hour: '4PM', demand: 95, pricing: 140, availability: 40 },
      { hour: '6PM', demand: 70, pricing: 115, availability: 65 },
      { hour: '8PM', demand: 45, pricing: 95, availability: 80 }
    ];

    setMarketData(mockMarketData);
  }, []);

  const handleApplyPricing = (recommendation: PricingRecommendation) => {
    // Implementation for applying pricing recommendation
    console.log('Applying pricing for:', recommendation.vendorName);
  };

  const handleBulkOptimization = () => {
    // Implementation for bulk pricing optimization
    console.log('Applying bulk optimization');
  };

  return (
    <div className="space-y-6">
      {/* Economic Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-green-500/10 border-green-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <DollarSign className="h-8 w-8 text-green-400" />
              <div>
                <p className="text-sm text-green-300">Total Savings</p>
                <p className="text-lg font-bold text-green-400">${totalSavings.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-500/10 border-blue-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-blue-400" />
              <div>
                <p className="text-sm text-blue-300">Profit Optimization</p>
                <p className="text-lg font-bold text-blue-400">{profitOptimization}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-purple-500/10 border-purple-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-purple-400" />
              <div>
                <p className="text-sm text-purple-300">Market Position</p>
                <p className="text-lg font-bold text-purple-400">Optimal</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-500/10 border-orange-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <BarChart3 className="h-8 w-8 text-orange-400" />
              <div>
                <p className="text-sm text-orange-300">ROI Impact</p>
                <p className="text-lg font-bold text-orange-400">+24.3%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Market Dynamics Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-400" />
            Real-Time Market Dynamics
          </CardTitle>
          <p className="text-muted-foreground">
            Dynamic pricing optimization based on demand, availability, and market conditions
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={marketData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="demand" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  name="Demand %" 
                />
                <Line 
                  type="monotone" 
                  dataKey="pricing" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  name="Pricing Index" 
                />
                <Line 
                  type="monotone" 
                  dataKey="availability" 
                  stroke="#f59e0b" 
                  strokeWidth={3}
                  name="Availability %" 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Dynamic Pricing Recommendations */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-400" />
                AI-Powered Pricing Recommendations
              </CardTitle>
              <p className="text-muted-foreground">
                Real-time pricing optimization based on market conditions and vendor availability
              </p>
            </div>
            <Button onClick={handleBulkOptimization} className="bg-green-600 hover:bg-green-700">
              <Target className="h-4 w-4 mr-2" />
              Apply All Optimizations
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {pricingRecommendations.map((rec) => (
            <Card key={rec.id} className="border-l-4 border-l-blue-500">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{rec.vendorName}</h3>
                    <div className="flex items-center gap-4 mt-2">
                      <Badge variant="outline">
                        Current: ${rec.currentPrice}
                      </Badge>
                      <Badge variant={rec.savings > 0 ? "default" : "destructive"}>
                        Recommended: ${rec.recommendedPrice}
                      </Badge>
                      <Badge variant="outline">
                        Market: ${rec.marketRate}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`flex items-center gap-2 ${rec.savings > 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {rec.savings > 0 ? <TrendingDown className="h-4 w-4" /> : <TrendingUp className="h-4 w-4" />}
                      <span className="font-semibold">
                        {rec.savings > 0 ? '-' : '+'}${Math.abs(rec.savings)} 
                        ({rec.savings > 0 ? 'Save' : 'Invest'})
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {rec.confidence}% confidence
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">AI Analysis:</p>
                    <ul className="space-y-1">
                      {rec.reasoning.map((reason, idx) => (
                        <li key={idx} className="text-sm flex items-start gap-2">
                          {rec.savings > 0 ? (
                            <CheckCircle className="h-3 w-3 text-green-400 mt-0.5 flex-shrink-0" />
                          ) : (
                            <AlertCircle className="h-3 w-3 text-orange-400 mt-0.5 flex-shrink-0" />
                          )}
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-end justify-end">
                    <Button
                      onClick={() => handleApplyPricing(rec)}
                      className={rec.savings > 0 ? "bg-green-600 hover:bg-green-700" : "bg-orange-600 hover:bg-orange-700"}
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      Apply Recommendation
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default EconomicIntelligence;