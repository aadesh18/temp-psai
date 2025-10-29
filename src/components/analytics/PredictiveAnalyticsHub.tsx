import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  TrendingUp, 
  TrendingDown,
  AlertTriangle, 
  Zap, 
  DollarSign,
  Calendar,
  Settings,
  Brain,
  BarChart3,
  Activity,
  Users,
  Wrench,
  Target,
  CheckCircle
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import EquipmentFailurePredictions from './EquipmentFailurePredictions';
import MaintenanceCostOptimization from './MaintenanceCostOptimization';
import TenantSatisfactionCorrelation from './TenantSatisfactionCorrelation';
import ResourceAllocationOptimization from './ResourceAllocationOptimization';
import SeasonalMaintenancePlanning from './SeasonalMaintenancePlanning';

interface PredictiveAnalyticsHubProps {
  userProfile: {
    role: string;
  };
}

const PredictiveAnalyticsHub: React.FC<PredictiveAnalyticsHubProps> = ({ userProfile }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [insights, setInsights] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPredictiveInsights();
  }, []);

  const fetchPredictiveInsights = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('predictive_insights')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) throw error;
      setInsights(data || []);
    } catch (error) {
      console.error('Error fetching insights:', error);
      toast.error('Failed to load predictive insights');
    } finally {
      setLoading(false);
    }
  };

  const mockMetrics = {
    equipmentFailurePrevention: {
      value: 85,
      change: 12,
      trend: 'up'
    },
    costOptimization: {
      value: '$24,500',
      change: 8,
      trend: 'up'
    },
    tenantSatisfaction: {
      value: 4.6,
      change: 0.3,
      trend: 'up'
    },
    resourceEfficiency: {
      value: 92,
      change: 5,
      trend: 'up'
    }
  };

  return (
    <div className="space-y-6">
      {/* Revolutionary Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Predictive Analytics Engine</h2>
          <p className="text-white/60">AI-powered insights for proactive property management</p>
        </div>
        
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="border-green-400 text-green-400">
            <Brain className="h-3 w-3 mr-1" />
            AI Models Active
          </Badge>
          
          <Badge variant="outline" className="border-blue-400 text-blue-400">
            <Activity className="h-3 w-3 mr-1" />
            Real-time Processing
          </Badge>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Failure Prevention</p>
                <p className="text-2xl font-bold text-white">{mockMetrics.equipmentFailurePrevention.value}%</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 text-sm">+{mockMetrics.equipmentFailurePrevention.change}%</span>
                </div>
              </div>
              <AlertTriangle className="h-8 w-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Cost Savings</p>
                <p className="text-2xl font-bold text-white">{mockMetrics.costOptimization.value}</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 text-sm">+{mockMetrics.costOptimization.change}%</span>
                </div>
              </div>
              <DollarSign className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Tenant Satisfaction</p>
                <p className="text-2xl font-bold text-white">{mockMetrics.tenantSatisfaction.value}/5</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 text-sm">+{mockMetrics.tenantSatisfaction.change}</span>
                </div>
              </div>
              <Users className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Resource Efficiency</p>
                <p className="text-2xl font-bold text-white">{mockMetrics.resourceEfficiency.value}%</p>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 text-sm">+{mockMetrics.resourceEfficiency.change}%</span>
                </div>
              </div>
              <Target className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Interface */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-6 bg-white/10 backdrop-blur-md border-white/20 mb-6">
              <TabsTrigger value="overview" className="data-[state=active]:bg-white/20">
                <BarChart3 className="h-4 w-4 mr-2" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="equipment" className="data-[state=active]:bg-white/20">
                <Wrench className="h-4 w-4 mr-2" />
                Equipment
              </TabsTrigger>
              <TabsTrigger value="costs" className="data-[state=active]:bg-white/20">
                <DollarSign className="h-4 w-4 mr-2" />
                Costs
              </TabsTrigger>
              <TabsTrigger value="satisfaction" className="data-[state=active]:bg-white/20">
                <Users className="h-4 w-4 mr-2" />
                Satisfaction
              </TabsTrigger>
              <TabsTrigger value="resources" className="data-[state=active]:bg-white/20">
                <Target className="h-4 w-4 mr-2" />
                Resources
              </TabsTrigger>
              <TabsTrigger value="seasonal" className="data-[state=active]:bg-white/20">
                <Calendar className="h-4 w-4 mr-2" />
                Seasonal
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Critical Insights */}
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-400" />
                    Critical Insights & Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-red-600/20 border border-red-400/30 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="h-5 w-5 text-red-400 mt-0.5" />
                        <div>
                          <h4 className="text-red-200 font-medium">HVAC System Critical Alert</h4>
                          <p className="text-red-300/80 text-sm mt-1">
                            Unit 4B showing 85% failure probability within 30 days. Immediate inspection recommended.
                          </p>
                          <div className="flex items-center gap-2 mt-3">
                            <Badge variant="destructive" className="text-xs">Critical</Badge>
                            <span className="text-red-300/60 text-xs">Confidence: 92%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-yellow-600/20 border border-yellow-400/30 rounded-lg">
                      <div className="flex items-start gap-3">
                        <DollarSign className="h-5 w-5 text-yellow-400 mt-0.5" />
                        <div>
                          <h4 className="text-yellow-200 font-medium">Cost Optimization Opportunity</h4>
                          <p className="text-yellow-300/80 text-sm mt-1">
                            Preventive maintenance scheduling could save $12,500 this quarter.
                          </p>
                          <div className="flex items-center gap-2 mt-3">
                            <Badge variant="outline" className="border-yellow-400 text-yellow-400 text-xs">High Impact</Badge>
                            <span className="text-yellow-300/60 text-xs">ROI: 340%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-green-600/20 border border-green-400/30 rounded-lg">
                      <div className="flex items-start gap-3">
                        <TrendingUp className="h-5 w-5 text-green-400 mt-0.5" />
                        <div>
                          <h4 className="text-green-200 font-medium">Tenant Satisfaction Improvement</h4>
                          <p className="text-green-300/80 text-sm mt-1">
                            Response time improvements have increased satisfaction by 15% this month.
                          </p>
                          <div className="flex items-center gap-2 mt-3">
                            <Badge variant="outline" className="border-green-400 text-green-400 text-xs">Positive Trend</Badge>
                            <span className="text-green-300/60 text-xs">Target: On Track</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* AI Model Performance */}
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Brain className="h-5 w-5 text-purple-400" />
                    AI Model Performance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-white/5 rounded-lg">
                      <h4 className="text-white font-medium mb-2">Equipment Failure Prediction</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-white/60">Accuracy</span>
                          <span className="text-green-400">94.2%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-white/60">Precision</span>
                          <span className="text-green-400">91.8%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-white/60">Recall</span>
                          <span className="text-green-400">89.5%</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-white/5 rounded-lg">
                      <h4 className="text-white font-medium mb-2">Cost Optimization</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-white/60">Accuracy</span>
                          <span className="text-green-400">87.6%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-white/60">ROI Prediction</span>
                          <span className="text-green-400">92.1%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-white/60">Variance</span>
                          <span className="text-yellow-400">±8.2%</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-white/5 rounded-lg">
                      <h4 className="text-white font-medium mb-2">Satisfaction Correlation</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-white/60">Correlation</span>
                          <span className="text-green-400">0.86</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-white/60">Prediction Accuracy</span>
                          <span className="text-green-400">90.3%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-white/60">Response Time</span>
                          <span className="text-blue-400">&lt;2s</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="equipment">
              <EquipmentFailurePredictions />
            </TabsContent>

            <TabsContent value="costs">
              <MaintenanceCostOptimization />
            </TabsContent>

            <TabsContent value="satisfaction">
              <TenantSatisfactionCorrelation />
            </TabsContent>

            <TabsContent value="resources">
              <ResourceAllocationOptimization />
            </TabsContent>

            <TabsContent value="seasonal">
              <SeasonalMaintenancePlanning />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* System Status */}
      <Card className="bg-green-600/10 border-green-400/30">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-green-400" />
            <div>
              <p className="text-green-200 font-medium">Phase 2: Predictive Analytics Engine</p>
              <p className="text-green-300/80 text-sm">
                AI-powered predictive analytics with equipment failure prediction, cost optimization, 
                tenant satisfaction correlation, resource allocation optimization, and seasonal maintenance planning.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PredictiveAnalyticsHub;