
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  AlertTriangle, 
  TrendingUp, 
  Cloud, 
  Droplets,
  Zap,
  Thermometer,
  Wind,
  Shield,
  Clock,
  MapPin,
  Bell
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PredictiveAlert {
  id: string;
  type: 'weather' | 'equipment' | 'structural' | 'environmental';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  probability: number;
  timeframe: string;
  affectedProperties: string[];
  preventiveActions: string[];
  estimatedCost: string;
  potentialSavings: string;
  aiConfidence: number;
  weatherData?: any;
  equipmentData?: any;
}

const PredictiveAlerts = () => {
  const { toast } = useToast();
  const [alerts, setAlerts] = useState<PredictiveAlert[]>([
    {
      id: 'pred-001',
      type: 'weather',
      severity: 'high',
      title: 'Heavy Rain & Flooding Risk',
      description: 'AI weather analysis predicts 3.2" rainfall in next 18 hours with high flood risk for properties near Sunset Creek',
      probability: 87,
      timeframe: 'Next 18 hours',
      affectedProperties: ['Sunset Towers', 'Creek View Apartments', 'Riverside Commons'],
      preventiveActions: [
        'Pre-position water extraction equipment',
        'Clear drainage systems and gutters',
        'Alert basement/ground floor tenants',
        'Deploy emergency vendors on standby'
      ],
      estimatedCost: '$2,500 prevention cost',
      potentialSavings: '$45,000 damage prevention',
      aiConfidence: 94,
      weatherData: {
        temperature: 72,
        humidity: 89,
        windSpeed: 15,
        pressure: 29.2
      }
    },
    {
      id: 'pred-002',
      type: 'equipment',
      severity: 'medium',
      title: 'HVAC System Failure Prediction',
      description: 'AI analysis of sensor data indicates 73% probability of HVAC compressor failure in Building A within 72 hours',
      probability: 73,
      timeframe: 'Next 72 hours',
      affectedProperties: ['Sunset Towers - Building A'],
      preventiveActions: [
        'Schedule immediate HVAC inspection',
        'Pre-order replacement compressor parts',
        'Arrange temporary cooling solutions',
        'Notify affected tenants of potential service'
      ],
      estimatedCost: '$1,200 preventive maintenance',
      potentialSavings: '$15,000 emergency repair + downtime',
      aiConfidence: 89,
      equipmentData: {
        vibration: 'elevated',
        temperature: 'above normal',
        pressure: 'declining',
        efficiency: 'decreased 23%'
      }
    },
    {
      id: 'pred-003',
      type: 'structural',
      severity: 'critical',
      title: 'Foundation Settlement Alert',
      description: 'IoT sensors detect micro-movements indicating potential foundation settlement in Building C basement level',
      probability: 91,
      timeframe: 'Immediate assessment needed',
      affectedProperties: ['Sunset Towers - Building C'],
      preventiveActions: [
        'Emergency structural engineering assessment',
        'Restrict access to affected areas',
        'Document all visible changes',
        'Contact insurance for coverage verification'
      ],
      estimatedCost: '$5,000 emergency assessment',
      potentialSavings: '$150,000+ catastrophic failure prevention',
      aiConfidence: 96
    },
    {
      id: 'pred-004',
      type: 'environmental',
      severity: 'low',
      title: 'Air Quality Concern',
      description: 'Nearby construction dust and pollutants may affect indoor air quality over next 5 days',
      probability: 65,
      timeframe: 'Next 5 days',
      affectedProperties: ['All properties - East facing units'],
      preventiveActions: [
        'Increase HVAC filtration frequency',
        'Close windows during peak construction',
        'Monitor air quality sensors',
        'Inform tenants with respiratory conditions'
      ],
      estimatedCost: '$300 enhanced filtration',
      potentialSavings: '$2,000 health-related issues prevention',
      aiConfidence: 78
    }
  ]);

  const [preventionMetrics, setPreventionMetrics] = useState({
    totalAlertsGenerated: 47,
    successfulPreventions: 89,
    costSavings: '$2.3M',
    accuracyRate: 94,
    responseTimeImprovement: 85
  });

  useEffect(() => {
    // Simulate new predictive alerts
    const interval = setInterval(() => {
      if (Math.random() > 0.9) {
        toast({
          title: "New Predictive Alert",
          description: "AI has detected a potential issue requiring attention",
        });
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [toast]);

  const handlePreventiveAction = (alertId: string, action: string) => {
    console.log(`Executing preventive action: ${action} for alert ${alertId}`);
    toast({
      title: "Preventive Action Initiated",
      description: `${action} has been automatically coordinated by AI`,
    });
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 border-red-300 text-red-800';
      case 'high': return 'bg-orange-100 border-orange-300 text-orange-800';
      case 'medium': return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'low': return 'bg-blue-100 border-blue-300 text-blue-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'weather': return <Cloud className="h-5 w-5" />;
      case 'equipment': return <Zap className="h-5 w-5" />;
      case 'structural': return <Shield className="h-5 w-5" />;
      case 'environmental': return <Wind className="h-5 w-5" />;
      default: return <AlertTriangle className="h-5 w-5" />;
    }
  };

  const getProbabilityColor = (probability: number) => {
    if (probability >= 90) return 'text-red-600';
    if (probability >= 75) return 'text-orange-600';
    if (probability >= 50) return 'text-yellow-600';
    return 'text-blue-600';
  };

  return (
    <div className="space-y-6">
      {/* Predictive Intelligence Header */}
      <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-purple-600" />
            Predictive Emergency Intelligence - Prevention &gt; Reaction
          </CardTitle>
          <p className="text-purple-700">
            Revolutionary AI system predicting and preventing emergencies before they occur
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-700">{preventionMetrics.totalAlertsGenerated}</div>
              <div className="text-sm text-gray-600">AI Alerts Generated</div>
              <div className="text-xs text-purple-600">This month</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-700">{preventionMetrics.successfulPreventions}%</div>
              <div className="text-sm text-gray-600">Prevention Success</div>
              <div className="text-xs text-green-600">Emergencies avoided</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-700">{preventionMetrics.costSavings}</div>
              <div className="text-sm text-gray-600">Cost Savings</div>
              <div className="text-xs text-blue-600">YTD prevention</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-700">{preventionMetrics.accuracyRate}%</div>
              <div className="text-sm text-gray-600">AI Accuracy</div>
              <div className="text-xs text-orange-600">Prediction rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-700">↓{preventionMetrics.responseTimeImprovement}%</div>
              <div className="text-sm text-gray-600">Response Time</div>
              <div className="text-xs text-indigo-600">vs reactive approach</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Predictive Alerts */}
      <div className="space-y-4">
        {alerts.map((alert) => (
          <Card key={alert.id} className={`${getSeverityColor(alert.severity)} transition-all duration-300 hover:shadow-lg`}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-white rounded-lg">
                      {getTypeIcon(alert.type)}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{alert.title}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <Badge className={`${alert.severity === 'critical' ? 'bg-red-600' : alert.severity === 'high' ? 'bg-orange-500' : alert.severity === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'} text-foreground`}>
                          {alert.severity.toUpperCase()} RISK
                        </Badge>
                        <Badge variant="outline">
                          {alert.probability}% probability
                        </Badge>
                        <Badge variant="outline">
                          <Clock className="h-3 w-3 mr-1" />
                          {alert.timeframe}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{alert.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                    <div>
                      <h4 className="font-semibold mb-2">Affected Properties</h4>
                      <div className="space-y-1">
                        {alert.affectedProperties.map((property, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <MapPin className="h-3 w-3 text-gray-500" />
                            <span>{property}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-3">
                        <div className="text-sm font-medium mb-1">AI Confidence</div>
                        <Progress value={alert.aiConfidence} className="h-2" />
                        <div className="text-xs text-gray-600 mt-1">{alert.aiConfidence}% confidence</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Preventive Actions</h4>
                      <div className="space-y-2">
                        {alert.preventiveActions.map((action, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-sm">
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>{action}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Cost Analysis</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="font-medium">Prevention Cost:</span>
                          <div className="text-orange-600">{alert.estimatedCost}</div>
                        </div>
                        <div>
                          <span className="font-medium">Potential Savings:</span>
                          <div className="text-green-600 font-semibold">{alert.potentialSavings}</div>
                        </div>
                        <div className="mt-2 p-2 bg-green-50 rounded border">
                          <div className="text-xs text-green-700">
                            ROI: {alert.potentialSavings.includes('$45,000') ? '1,700%' : 
                                  alert.potentialSavings.includes('$15,000') ? '1,150%' :
                                  alert.potentialSavings.includes('$150,000') ? '2,900%' : '567%'} return
                          </div>
                        </div>
                      </div>

                      {alert.weatherData && (
                        <div className="mt-3 p-2 bg-blue-50 rounded border">
                          <div className="text-xs font-medium mb-1">Weather Data</div>
                          <div className="grid grid-cols-2 gap-1 text-xs">
                            <div>Temp: {alert.weatherData.temperature}°F</div>
                            <div>Humidity: {alert.weatherData.humidity}%</div>
                            <div>Wind: {alert.weatherData.windSpeed} mph</div>
                            <div>Pressure: {alert.weatherData.pressure}"</div>
                          </div>
                        </div>
                      )}

                      {alert.equipmentData && (
                        <div className="mt-3 p-2 bg-orange-50 rounded border">
                          <div className="text-xs font-medium mb-1">Equipment Sensors</div>
                          <div className="space-y-1 text-xs">
                            {Object.entries(alert.equipmentData).map(([key, value]) => (
                              <div key={key}>
                                {key}: <span className="font-medium">{value as string}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="ml-6 flex flex-col gap-2">
                  <Button 
                    className="bg-purple-600 hover:bg-purple-700"
                    onClick={() => handlePreventiveAction(alert.id, 'Execute All Actions')}
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    Execute Prevention
                  </Button>
                  
                  <Button 
                    variant="outline"
                    onClick={() => handlePreventiveAction(alert.id, 'Schedule Assessment')}
                  >
                    <Clock className="h-4 w-4 mr-2" />
                    Schedule Assessment
                  </Button>
                  
                  <Button 
                    variant="outline"
                    onClick={() => handlePreventiveAction(alert.id, 'Notify Stakeholders')}
                  >
                    <Bell className="h-4 w-4 mr-2" />
                    Notify All
                  </Button>
                  
                  {alert.severity === 'critical' && (
                    <Button 
                      className="bg-red-600 hover:bg-red-700"
                      onClick={() => handlePreventiveAction(alert.id, 'Emergency Protocol')}
                    >
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Emergency Mode
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revolutionary Prevention Impact */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            Revolutionary Prevention Impact - Proactive vs. Reactive
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Predictive Capabilities</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Weather-based risk prediction:</span>
                  <span className="font-bold text-blue-600">72 hours advance</span>
                </div>
                <div className="flex justify-between">
                  <span>Equipment failure prediction:</span>
                  <span className="font-bold text-orange-600">2-4 weeks advance</span>
                </div>
                <div className="flex justify-between">
                  <span>Structural issue detection:</span>
                  <span className="font-bold text-purple-600">Real-time IoT</span>
                </div>
                <div className="flex justify-between">
                  <span>Environmental monitoring:</span>
                  <span className="font-bold text-green-600">24/7 continuous</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Cost Impact Analysis</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Emergency response costs reduced:</span>
                  <span className="font-bold text-green-600">↓89%</span>
                </div>
                <div className="flex justify-between">
                  <span>Business interruption minimized:</span>
                  <span className="font-bold text-blue-600">↓92%</span>
                </div>
                <div className="flex justify-between">
                  <span>Insurance claims prevented:</span>
                  <span className="font-bold text-purple-600">76% reduction</span>
                </div>
                <div className="flex justify-between">
                  <span>Tenant satisfaction improved:</span>
                  <span className="font-bold text-orange-600">↑87%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PredictiveAlerts;
