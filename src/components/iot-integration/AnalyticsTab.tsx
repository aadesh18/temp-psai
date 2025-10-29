import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Activity, Thermometer, Zap } from 'lucide-react';

const AnalyticsTab: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle>System Health Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">98.7%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">234</div>
                <div className="text-sm text-muted-foreground">Responses Today</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">12.3s</div>
                <div className="text-sm text-muted-foreground">Avg Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">89%</div>
                <div className="text-sm text-muted-foreground">Prevention Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cost Impact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">$18,400</div>
              <div className="text-sm text-muted-foreground">Monthly Savings from Early Detection</div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Prevented Equipment Failures</span>
                <span className="font-medium">$12,200</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Energy Optimization</span>
                <span className="font-medium">$3,800</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Reduced Emergency Calls</span>
                <span className="font-medium">$2,400</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Predictive Insights
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border">
              <Activity className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <div className="font-medium text-blue-900">Vibration Pattern Analysis</div>
                <div className="text-sm text-blue-700">Pump vibration increasing 15% weekly - recommend inspection within 48 hours</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border">
              <Thermometer className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div>
                <div className="font-medium text-yellow-900">Temperature Correlation</div>
                <div className="text-sm text-yellow-700">HVAC efficiency drops 12% when outside temperature exceeds 85°F</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border">
              <Zap className="h-5 w-5 text-green-600 mt-0.5" />
              <div>
                <div className="font-medium text-green-900">Power Optimization</div>
                <div className="text-sm text-green-700">Automated load balancing reduced peak consumption by 23%</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsTab;