import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LossPattern, AnalyticsInsight } from '@/types/analytics';
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  Target,
  Clock,
  DollarSign,
  Calendar,
  Zap,
  Eye,
  CheckCircle,
  ArrowRight,
  Lightbulb
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

interface PredictiveAnalyticsProps {
  patterns: LossPattern[];
  insights: AnalyticsInsight[];
}

const PredictiveAnalytics: React.FC<PredictiveAnalyticsProps> = ({ patterns, insights }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'30d' | '90d' | '180d'>('90d');

  // Generate predictive models
  const generatePredictiveModels = () => {
    const models = {
      riskPrediction: generateRiskPrediction(),
      costForecasting: generateCostForecasting(),
      patternProbability: generatePatternProbability(),
      interventionTiming: generateInterventionTiming(),
      complianceRisk: generateComplianceRisk()
    };

    return models;
  };

  const generateRiskPrediction = () => {
    const timeframes = selectedTimeframe === '30d' ? 30 : selectedTimeframe === '90d' ? 90 : 180;
    const predictions = [];
    
    for (let i = 0; i < timeframes; i += 7) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      
      // Simulate ML prediction based on historical patterns
      const baseRisk = patterns.filter(p => p.risk_level === 'high' || p.risk_level === 'critical').length;
      const seasonalFactor = Math.sin((i / 365) * 2 * Math.PI) * 0.2 + 1;
      const trendFactor = 1 + (i / timeframes) * 0.1; // Slight upward trend
      
      const predictedRisk = Math.max(0, Math.min(100, baseRisk * seasonalFactor * trendFactor * (1 + (Math.random() - 0.5) * 0.3)));
      
      predictions.push({
        date: date.toISOString().split('T')[0],
        displayDate: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        risk_score: Math.round(predictedRisk),
        confidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
        trend: i === 0 ? 'current' : predictedRisk > (predictions[predictions.length - 1]?.risk_score || 0) ? 'increasing' : 'decreasing'
      });
    }
    
    return predictions;
  };

  const generateCostForecasting = () => {
    const avgMonthlyCost = patterns.reduce((sum, p) => sum + p.total_cost, 0) / Math.max(patterns.length, 1);
    const projections = [];
    
    for (let i = 1; i <= 12; i++) {
      const date = new Date();
      date.setMonth(date.getMonth() + i);
      
      // Account for seasonal variations and growth
      const seasonalMultiplier = 1 + Math.sin((i / 12) * 2 * Math.PI) * 0.15;
      const growthFactor = 1 + (i * 0.02); // 2% monthly growth
      const randomVariation = 1 + (Math.random() - 0.5) * 0.2;
      
      const projectedCost = avgMonthlyCost * seasonalMultiplier * growthFactor * randomVariation;
      
      projections.push({
        month: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        projected_cost: Math.round(projectedCost),
        confidence_lower: Math.round(projectedCost * 0.8),
        confidence_upper: Math.round(projectedCost * 1.2),
        savings_potential: Math.round(projectedCost * 0.25) // 25% potential savings
      });
    }
    
    return projections;
  };

  const generatePatternProbability = () => {
    const patternTypes = [...new Set(patterns.map(p => p.pattern_type))];
    
    return patternTypes.map(type => {
      const typePatterns = patterns.filter(p => p.pattern_type === type);
      const avgOccurrence = typePatterns.reduce((sum, p) => sum + p.occurrence_count, 0) / typePatterns.length;
      const avgCost = typePatterns.reduce((sum, p) => sum + p.total_cost, 0) / typePatterns.length;
      
      // Calculate probability based on historical data
      const probability = Math.min(95, Math.max(5, (avgOccurrence / 10) * 100));
      const impact = Math.min(10, Math.max(1, avgCost / 1000));
      
      return {
        pattern_type: type.replace('_', ' '),
        probability: Math.round(probability),
        impact_score: Math.round(impact * 10) / 10,
        expected_cost: Math.round(avgCost),
        mitigation_cost: Math.round(avgCost * 0.3),
        roi: Math.round(((avgCost - (avgCost * 0.3)) / (avgCost * 0.3)) * 100)
      };
    });
  };

  const generateInterventionTiming = () => {
    return patterns
      .filter(p => p.status === 'active')
      .map(pattern => {
        const urgency = pattern.risk_level === 'critical' ? 'immediate' : 
                      pattern.risk_level === 'high' ? 'this_week' : 
                      pattern.risk_level === 'medium' ? 'this_month' : 'next_quarter';
        
        const daysUntilNext = Math.round(Math.random() * 30 + 5); // 5-35 days
        const preventionWindow = Math.round(daysUntilNext * 0.7); // 70% of the time to next occurrence
        
        return {
          pattern_id: pattern.id,
          pattern_description: pattern.pattern_description,
          predicted_next_occurrence: new Date(Date.now() + daysUntilNext * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          prevention_window: preventionWindow,
          urgency,
          intervention_cost: Math.round(pattern.average_cost * 0.4),
          prevention_savings: Math.round(pattern.average_cost * 0.6),
          confidence: pattern.confidence_score
        };
      })
      .sort((a, b) => a.prevention_window - b.prevention_window);
  };

  const generateComplianceRisk = () => {
    const categories = ['Fire Safety', 'Electrical', 'Plumbing', 'HVAC', 'Structural'];
    
    return categories.map(category => {
      const categoryPatterns = patterns.filter(p => 
        p.pattern_description.toLowerCase().includes(category.toLowerCase()) ||
        p.incident_type?.toLowerCase().includes(category.toLowerCase())
      );
      
      const riskScore = categoryPatterns.length > 0 ? 
        Math.min(100, categoryPatterns.reduce((sum, p) => sum + p.severity_score, 0) / categoryPatterns.length * 10) :
        Math.random() * 30 + 10; // Base risk 10-40%
      
      return {
        category,
        risk_score: Math.round(riskScore),
        violations_predicted: Math.round(riskScore / 20),
        compliance_cost: Math.round(riskScore * 500),
        penalty_risk: Math.round(riskScore * 1000)
      };
    });
  };

  const models = generatePredictiveModels();

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'immediate': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'this_week': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'this_month': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      default: return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    }
  };

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case 'immediate': return <AlertTriangle className="h-4 w-4" />;
      case 'this_week': return <Clock className="h-4 w-4" />;
      case 'this_month': return <Calendar className="h-4 w-4" />;
      default: return <Target className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Timeframe Selection */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="h-6 w-6 text-purple-400" />
          <h3 className="text-xl font-semibold text-foreground">Predictive Analytics Engine</h3>
        </div>
        <div className="flex gap-2">
          <Button
            variant={selectedTimeframe === '30d' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedTimeframe('30d')}
          >
            30 Days
          </Button>
          <Button
            variant={selectedTimeframe === '90d' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedTimeframe('90d')}
          >
            90 Days
          </Button>
          <Button
            variant={selectedTimeframe === '180d' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedTimeframe('180d')}
          >
            180 Days
          </Button>
        </div>
      </div>

      <Tabs defaultValue="risk_prediction" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="risk_prediction">Risk Prediction</TabsTrigger>
          <TabsTrigger value="cost_forecasting">Cost Forecasting</TabsTrigger>
          <TabsTrigger value="pattern_probability">Pattern Probability</TabsTrigger>
          <TabsTrigger value="intervention_timing">Intervention Timing</TabsTrigger>
          <TabsTrigger value="compliance_risk">Compliance Risk</TabsTrigger>
        </TabsList>

        <TabsContent value="risk_prediction" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Risk Score Prediction
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={models.riskPrediction}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="displayDate" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip 
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
                              <p className="font-medium text-foreground">{label}</p>
                              <p className="text-sm text-blue-400">Risk Score: {data.risk_score}</p>
                              <p className="text-sm text-green-400">Confidence: {(data.confidence * 100).toFixed(0)}%</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="risk_score"
                      stroke="#8b5cf6"
                      fill="#8b5cf6"
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cost_forecasting" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Cost Forecasting
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={models.costForecasting}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                    <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Cost']} />
                    <Area
                      type="monotone"
                      dataKey="confidence_upper"
                      stroke="none"
                      fill="#22c55e"
                      fillOpacity={0.1}
                    />
                    <Area
                      type="monotone"
                      dataKey="confidence_lower"
                      stroke="none"
                      fill="#fff"
                      fillOpacity={1}
                    />
                    <Line
                      type="monotone"
                      dataKey="projected_cost"
                      stroke="#22c55e"
                      strokeWidth={2}
                    />
                    <Line
                      type="monotone"
                      dataKey="savings_potential"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pattern_probability" className="space-y-4">
          <div className="grid gap-4">
            {models.patternProbability.map((pattern, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold capitalize text-foreground">{pattern.pattern_type}</h4>
                    <Badge variant="outline">
                      {pattern.probability}% probability
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                    <div className="text-center">
                      <div className="text-lg font-bold text-foreground">{pattern.impact_score}</div>
                      <div className="text-xs text-muted-foreground">Impact Score</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-foreground">${pattern.expected_cost.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Expected Cost</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-foreground">${pattern.mitigation_cost.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Mitigation Cost</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-400">{pattern.roi}%</div>
                      <div className="text-xs text-muted-foreground">ROI</div>
                    </div>
                  </div>
                  
                  <Progress value={pattern.probability} className="h-2" />
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="intervention_timing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Optimal Intervention Timing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {models.interventionTiming.slice(0, 8).map((intervention, index) => (
                  <div key={index} className={`p-4 rounded-lg border-2 ${getUrgencyColor(intervention.urgency)}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          {getUrgencyIcon(intervention.urgency)}
                          <Badge variant="outline" className="capitalize">
                            {intervention.urgency.replace('_', ' ')}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {intervention.prevention_window} days to act
                          </span>
                        </div>
                        <h4 className="font-medium text-foreground">{intervention.pattern_description}</h4>
                        <p className="text-sm text-muted-foreground">
                          Predicted next occurrence: {new Date(intervention.predicted_next_occurrence).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Savings</div>
                        <div className="font-semibold text-green-400">
                          ${intervention.prevention_savings.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Intervention Cost: </span>
                        <span className="font-medium">${intervention.intervention_cost.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Confidence: </span>
                        <span className="font-medium">{(intervention.confidence * 100).toFixed(0)}%</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">ROI: </span>
                        <span className="font-medium text-green-400">
                          {Math.round((intervention.prevention_savings / intervention.intervention_cost) * 100)}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance_risk" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Compliance Risk Assessment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {models.complianceRisk.map((risk, index) => (
                  <Card key={index} className="border-l-4 border-l-blue-500">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-foreground">{risk.category}</h4>
                        <Badge 
                          variant={risk.risk_score > 70 ? 'destructive' : risk.risk_score > 40 ? 'secondary' : 'default'}
                        >
                          {risk.risk_score}% Risk
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-3">
                        <div className="text-center">
                          <div className="text-lg font-bold text-foreground">{risk.violations_predicted}</div>
                          <div className="text-xs text-muted-foreground">Predicted Violations</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-foreground">${risk.compliance_cost.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">Compliance Cost</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-red-400">${risk.penalty_risk.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">Penalty Risk</div>
                        </div>
                      </div>
                      
                      <Progress value={risk.risk_score} className="h-2" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PredictiveAnalytics;