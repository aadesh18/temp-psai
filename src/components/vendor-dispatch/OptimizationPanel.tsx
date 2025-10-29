import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { 
  Activity, 
  DollarSign, 
  CheckCircle, 
  Clock, 
  TrendingUp 
} from 'lucide-react';

const OptimizationPanel: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Real-Time Optimization
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-green-50 rounded border">
              <div>
                <div className="font-medium text-green-900">Route Optimization</div>
                <div className="text-sm text-green-700">3 vendors repositioned for 23% faster response</div>
              </div>
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>

            <div className="flex justify-between items-center p-3 bg-blue-50 rounded border">
              <div>
                <div className="font-medium text-blue-900">Load Balancing</div>
                <div className="text-sm text-blue-700">Workload distributed across 5 available vendors</div>
              </div>
              <Activity className="h-5 w-5 text-blue-600" />
            </div>

            <div className="flex justify-between items-center p-3 bg-purple-50 rounded border">
              <div>
                <div className="font-medium text-purple-900">Predictive Scheduling</div>
                <div className="text-sm text-purple-700">Next 4 jobs pre-optimized for efficiency</div>
              </div>
              <Clock className="h-5 w-5 text-purple-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Cost Impact Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">$12,400</div>
            <div className="text-sm text-muted-foreground">Monthly Savings with AI Optimization</div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Reduced Response Time</span>
              <span className="font-medium">$4,200</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Smart Vendor Matching</span>
              <span className="font-medium">$3,800</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Route Optimization</span>
              <span className="font-medium">$2,900</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Quality Improvements</span>
              <span className="font-medium">$1,500</span>
            </div>
          </div>

          <div className="pt-2">
            <div className="flex justify-between text-sm mb-1">
              <span>Efficiency Improvement</span>
              <span>73%</span>
            </div>
            <Progress value={73} className="h-2" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OptimizationPanel;