import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Zap, 
  AlertTriangle, 
  Shield,
  TrendingUp,
  Clock,
  Target,
  Activity,
  CheckCircle,
  XCircle,
  Eye
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface PredictiveAlert {
  id: string;
  propertyId: string;
  propertyName: string;
  riskType: 'equipment_failure' | 'weather_damage' | 'maintenance_overdue' | 'safety_hazard';
  severity: 'low' | 'medium' | 'high' | 'critical';
  probability: number;
  timeframe: string;
  description: string;
  preventiveActions: string[];
  estimatedCost: number;
  preventionSavings: number;
  recommendedVendor?: string;
}

interface PreventionMetric {
  date: string;
  prevented: number;
  reactive: number;
  savings: number;
}

const PredictivePreventionHub: React.FC = () => {
  const [alerts, setAlerts] = useState<PredictiveAlert[]>([]);
  const [preventionMetrics, setPreventionMetrics] = useState<PreventionMetric[]>([]);
  const [totalPrevented, setTotalPrevented] = useState(47);
  const [totalSavings, setTotalSavings] = useState(234500);

  useEffect(() => {
    // Generate mock predictive alerts
    const mockAlerts: PredictiveAlert[] = [
      {
        id: '1',
        propertyId: 'prop-123',
        propertyName: 'Sunset Gardens Apartments',
        riskType: 'equipment_failure',
        severity: 'high',
        probability: 87.3,
        timeframe: '5-7 days',
        description: 'HVAC System showing signs of compressor failure based on energy consumption patterns',
        preventiveActions: [
          'Schedule preventive maintenance',
          'Replace aging compressor components',
          'Optimize system settings'
        ],
        estimatedCost: 2400,
        preventionSavings: 8500,
        recommendedVendor: 'Elite HVAC Services'
      },
      {
        id: '2',
        propertyId: 'prop-456',
        propertyName: 'Downtown Lofts',
        riskType: 'weather_damage',
        severity: 'critical',
        probability: 94.1,
        timeframe: '24-48 hours',
        description: 'Roof vulnerability detected with incoming severe weather forecast',
        preventiveActions: [
          'Emergency roof inspection',
          'Secure loose materials',
          'Deploy protective coverings'
        ],
        estimatedCost: 1200,
        preventionSavings: 15000,
        recommendedVendor: 'Guardian Roofing'
      },
      {
        id: '3',
        propertyId: 'prop-789',
        propertyName: 'Harbor View Complex',
        riskType: 'maintenance_overdue',
        severity: 'medium',
        probability: 73.6,
        timeframe: '2-3 weeks',
        description: 'Fire suppression system overdue for inspection, compliance risk increasing',
        preventiveActions: [
          'Schedule fire system inspection',
          'Update compliance documentation',
          'Test all emergency systems'
        ],
        estimatedCost: 800,
        preventionSavings: 3200,
        recommendedVendor: 'FireSafe Solutions'
      }
    ];

    setAlerts(mockAlerts);

    // Generate prevention metrics
    const mockMetrics: PreventionMetric[] = [
      { date: 'Jan', prevented: 12, reactive: 8, savings: 45000 },
      { date: 'Feb', prevented: 15, reactive: 6, savings: 52000 },
      { date: 'Mar', prevented: 18, reactive: 4, savings: 61000 },
      { date: 'Apr', prevented: 22, reactive: 5, savings: 58000 },
      { date: 'May', prevented: 20, reactive: 3, savings: 67000 },
      { date: 'Jun', prevented: 25, reactive: 2, savings: 72000 }
    ];

    setPreventionMetrics(mockMetrics);
  }, []);

  const handleTakePreventiveAction = (alert: PredictiveAlert) => {
    console.log('Taking preventive action for:', alert.id);
    // Implementation for initiating preventive action
  };

  const handleViewDetails = (alert: PredictiveAlert) => {
    console.log('Viewing details for:', alert.id);
    // Implementation for viewing alert details
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-400 border-red-500';
      case 'high': return 'text-orange-400 border-orange-500';
      case 'medium': return 'text-yellow-400 border-yellow-500';
      case 'low': return 'text-green-400 border-green-500';
      default: return 'text-gray-400 border-gray-500';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <XCircle className="h-4 w-4" />;
      case 'high': return <AlertTriangle className="h-4 w-4" />;
      case 'medium': return <Clock className="h-4 w-4" />;
      case 'low': return <CheckCircle className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Prevention Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-green-500/10 border-green-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Shield className="h-8 w-8 text-green-400" />
              <div>
                <p className="text-sm text-green-300">Incidents Prevented</p>
                <p className="text-lg font-bold text-green-400">{totalPrevented}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-blue-500/10 border-blue-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-blue-400" />
              <div>
                <p className="text-sm text-blue-300">Prevention Savings</p>
                <p className="text-lg font-bold text-blue-400">${(totalSavings/1000).toFixed(0)}k</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-purple-500/10 border-purple-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-purple-400" />
              <div>
                <p className="text-sm text-purple-300">Active Predictions</p>
                <p className="text-lg font-bold text-purple-400">{alerts.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-500/10 border-orange-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Zap className="h-8 w-8 text-orange-400" />
              <div>
                <p className="text-sm text-orange-300">Prevention Rate</p>
                <p className="text-lg font-bold text-orange-400">89.2%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Prevention Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-400" />
            Prevention vs Reactive Response Trends
          </CardTitle>
          <p className="text-muted-foreground">
            Tracking the shift from reactive to preventive maintenance strategies
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={preventionMetrics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="prevented" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  name="Prevented Incidents" 
                />
                <Line 
                  type="monotone" 
                  dataKey="reactive" 
                  stroke="#ef4444" 
                  strokeWidth={3}
                  name="Reactive Responses" 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Predictive Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-400" />
            Active Predictive Alerts
          </CardTitle>
          <p className="text-muted-foreground">
            AI-powered early warning system for potential property issues
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {alerts.map((alert) => (
            <Card key={alert.id} className={`border-l-4 ${getSeverityColor(alert.severity)}`}>
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-start gap-3">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full ${getSeverityColor(alert.severity)} bg-opacity-20`}>
                      {getSeverityIcon(alert.severity)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{alert.propertyName}</h3>
                      <p className="text-sm text-muted-foreground capitalize">
                        {alert.riskType.replace('_', ' ')} • {alert.timeframe}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleViewDetails(alert)}
                      variant="outline"
                      size="sm"
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      Details
                    </Button>
                    <Button
                      onClick={() => handleTakePreventiveAction(alert)}
                      className="bg-blue-600 hover:bg-blue-700"
                      size="sm"
                    >
                      <Zap className="h-4 w-4 mr-1" />
                      Prevent Now
                    </Button>
                  </div>
                </div>

                <p className="text-sm mb-4">{alert.description}</p>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium">Risk Probability</span>
                      <span className="text-sm text-muted-foreground">{alert.probability}%</span>
                    </div>
                    <Progress value={alert.probability} className="h-2" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground">Prevention Cost</p>
                      <p className="text-lg font-semibold text-green-400">${alert.estimatedCost.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Potential Savings</p>
                      <p className="text-lg font-semibold text-blue-400">${alert.preventionSavings.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">ROI</p>
                      <p className="text-lg font-semibold text-purple-400">
                        {(((alert.preventionSavings - alert.estimatedCost) / alert.estimatedCost) * 100).toFixed(0)}%
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-2">Recommended Actions:</p>
                    <ul className="space-y-1">
                      {alert.preventiveActions.map((action, idx) => (
                        <li key={idx} className="text-sm flex items-start gap-2">
                          <CheckCircle className="h-3 w-3 text-green-400 mt-0.5 flex-shrink-0" />
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {alert.recommendedVendor && (
                    <div className="pt-2 border-t">
                      <Badge variant="outline" className="border-blue-500 text-blue-400">
                        Recommended: {alert.recommendedVendor}
                      </Badge>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default PredictivePreventionHub;