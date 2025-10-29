import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  X, 
  TrendingUp, 
  AlertTriangle, 
  Shield, 
  Activity,
  Clock,
  MapPin,
  Phone,
  Mail,
  FileText,
  Calendar,
  BarChart3
} from 'lucide-react';
import { PropertyRisk } from '@/pages/RiskMapping';

interface RiskAnalyticsSidebarProps {
  property: PropertyRisk;
  onClose: () => void;
}

const RiskAnalyticsSidebar: React.FC<RiskAnalyticsSidebarProps> = ({
  property,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState('overview');

  const getRiskColor = (riskScore: number) => {
    if (riskScore >= 80) return 'text-red-500';
    if (riskScore >= 60) return 'text-orange-500';
    if (riskScore >= 40) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getRiskLevel = (riskScore: number) => {
    if (riskScore >= 80) return 'Extreme';
    if (riskScore >= 60) return 'High';
    if (riskScore >= 40) return 'Medium';
    return 'Low';
  };

  const getRiskRecommendations = (riskScore: number, riskType: string) => {
    if (riskScore >= 80) {
      return [
        `Immediate action required for ${riskType.toLowerCase()} risk`,
        'Schedule emergency inspection',
        'Review insurance coverage',
        'Implement emergency protocols'
      ];
    }
    if (riskScore >= 60) {
      return [
        `Monitor ${riskType.toLowerCase()} conditions closely`,
        'Schedule preventive maintenance',
        'Update emergency procedures',
        'Consider risk mitigation measures'
      ];
    }
    return [
      `Continue regular monitoring of ${riskType.toLowerCase()} risk`,
      'Maintain standard maintenance schedule',
      'Review annually'
    ];
  };

  // Mock historical data
  const historicalRiskData = [
    { month: 'Jan', weather: 45, seismic: 20, fire: 30, flood: 25 },
    { month: 'Feb', weather: 50, seismic: 22, fire: 35, flood: 28 },
    { month: 'Mar', weather: 55, seismic: 25, fire: 40, flood: 30 },
    { month: 'Apr', weather: 60, seismic: 23, fire: 45, flood: 32 },
    { month: 'May', weather: 65, seismic: 27, fire: 50, flood: 35 },
    { month: 'Jun', weather: property.risks.weather, seismic: property.risks.seismic, fire: property.risks.fire, flood: property.risks.flood }
  ];

  const riskTypes = [
    { key: 'weather', label: 'Weather', icon: Activity, score: property.risks.weather },
    { key: 'seismic', label: 'Seismic', icon: Activity, score: property.risks.seismic },
    { key: 'fire', label: 'Fire', icon: Activity, score: property.risks.fire },
    { key: 'flood', label: 'Flood', icon: Activity, score: property.risks.flood }
  ];

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="p-4 border-b border-border/50">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h2 className="font-semibold text-lg truncate">{property.propertyName}</h2>
            <p className="text-sm text-muted-foreground truncate">{property.address}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline" className={getRiskColor(property.risks.overall)}>
                Overall Risk: {property.risks.overall}
              </Badge>
              {property.activeAlerts > 0 && (
                <Badge variant="destructive">
                  {property.activeAlerts} Alert{property.activeAlerts > 1 ? 's' : ''}
                </Badge>
              )}
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="risks">Risk Details</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4 mt-4">
              {/* Risk Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Risk Assessment Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {riskTypes.map((risk) => (
                    <div key={risk.key} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2">
                          <risk.icon className="h-3 w-3" />
                          {risk.label}
                        </span>
                        <span className={getRiskColor(risk.score)}>
                          {risk.score} - {getRiskLevel(risk.score)}
                        </span>
                      </div>
                      <Progress value={risk.score} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Active Alerts */}
              {property.activeAlerts > 0 && (
                <Card className="border-red-200 bg-red-50/50">
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center gap-2 text-red-600">
                      <AlertTriangle className="h-4 w-4" />
                      Active Alerts ({property.activeAlerts})
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="p-2 bg-white rounded border-l-4 border-red-500">
                      <p className="text-sm font-medium">Severe Weather Warning</p>
                      <p className="text-xs text-muted-foreground">High winds expected in the area</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        <Clock className="h-3 w-3 inline mr-1" />
                        2 hours ago
                      </p>
                    </div>
                    {property.activeAlerts > 1 && (
                      <div className="p-2 bg-white rounded border-l-4 border-orange-500">
                        <p className="text-sm font-medium">Fire Risk Elevated</p>
                        <p className="text-xs text-muted-foreground">Dry conditions increase fire risk</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          <Clock className="h-3 w-3 inline mr-1" />
                          6 hours ago
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Phone className="h-4 w-4 mr-2" />
                    Contact Property Manager
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <FileText className="h-4 w-4 mr-2" />
                    Generate Risk Report
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Inspection
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Shield className="h-4 w-4 mr-2" />
                    Review Insurance
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="risks" className="space-y-4 mt-4">
              {riskTypes.map((risk) => (
                <Card key={risk.key}>
                  <CardHeader>
                    <CardTitle className="text-sm flex items-center gap-2">
                      <risk.icon className="h-4 w-4" />
                      {risk.label} Risk - {getRiskLevel(risk.score)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Risk Score</span>
                      <span className={`font-bold ${getRiskColor(risk.score)}`}>
                        {risk.score}/100
                      </span>
                    </div>
                    <Progress value={risk.score} className="h-3" />
                    
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Recommendations:</h4>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {getRiskRecommendations(risk.score, risk.label).map((rec, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-primary">•</span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="history" className="space-y-4 mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    6-Month Risk Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {historicalRiskData.map((data, index) => (
                      <div key={data.month} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>{data.month}</span>
                          <span className="text-muted-foreground">
                            Avg: {Math.round((data.weather + data.seismic + data.fire + data.flood) / 4)}
                          </span>
                        </div>
                        <div className="grid grid-cols-4 gap-1">
                          <div className="text-center">
                            <div className="text-xs text-muted-foreground">W</div>
                            <div className={`text-xs font-medium ${getRiskColor(data.weather)}`}>
                              {data.weather}
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-xs text-muted-foreground">S</div>
                            <div className={`text-xs font-medium ${getRiskColor(data.seismic)}`}>
                              {data.seismic}
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-xs text-muted-foreground">F</div>
                            <div className={`text-xs font-medium ${getRiskColor(data.fire)}`}>
                              {data.fire}
                            </div>
                          </div>
                          <div className="text-center">
                            <div className="text-xs text-muted-foreground">Fl</div>
                            <div className={`text-xs font-medium ${getRiskColor(data.flood)}`}>
                              {data.flood}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Recent Events</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-xs">
                    <div className="p-2 bg-muted/50 rounded">
                      <p className="font-medium">Weather Alert Resolved</p>
                      <p className="text-muted-foreground">Severe weather warning lifted</p>
                      <p className="text-muted-foreground">2 days ago</p>
                    </div>
                    <div className="p-2 bg-muted/50 rounded">
                      <p className="font-medium">Risk Assessment Updated</p>
                      <p className="text-muted-foreground">Annual risk evaluation completed</p>
                      <p className="text-muted-foreground">1 week ago</p>
                    </div>
                    <div className="p-2 bg-muted/50 rounded">
                      <p className="font-medium">Insurance Review</p>
                      <p className="text-muted-foreground">Coverage limits updated</p>
                      <p className="text-muted-foreground">2 weeks ago</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </ScrollArea>
    </div>
  );
};

export default RiskAnalyticsSidebar;