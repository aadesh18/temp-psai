
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  Wrench,
  Activity,
  Brain,
  Target,
  Zap
} from 'lucide-react';

interface PredictiveAnalyticsProps {
  maintenanceData: any[];
  onScheduleMaintenance: (equipmentId: string) => void;
}

const PredictiveAnalytics: React.FC<PredictiveAnalyticsProps> = ({
  maintenanceData,
  onScheduleMaintenance
}) => {
  return (
    <div className="space-y-6 pt-12 md:pt-16 lg:pt-20">
      {/* Predictive Analytics Header */}
      <Card className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 border-cyan-500/30">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-white" />
              <div>
                <CardTitle className="text-2xl text-white">Predictive Analytics</CardTitle>
                <p className="text-cyan-100">Equipment failure prediction & prevention</p>
              </div>
            </div>
            <Badge className="bg-green-500/20 text-green-300 border-green-500/50">
              Models Active
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Equipment Failure Predictions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-900/95 border-red-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              High Risk Equipment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-red-300">HVAC Unit #3</h4>
                  <p className="text-sm text-red-200/80">Building A - Rooftop</p>
                </div>
                <Badge className="bg-red-500 text-white">Critical</Badge>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-red-300 text-sm">Failure Probability</span>
                  <span className="text-red-300 font-bold">87%</span>
                </div>
                <Progress value={87} className="h-2" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-red-200/80">Predicted failure in</span>
                  <span className="text-red-300 font-medium">2-3 days</span>
                </div>
              </div>
              <Button 
                className="w-full mt-3 bg-red-600 hover:bg-red-700"
                onClick={() => onScheduleMaintenance('hvac-3')}
              >
                <Wrench className="h-4 w-4 mr-2" />
                Schedule Preventive Maintenance
              </Button>
            </div>

            <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-yellow-300">Water Heater #2</h4>
                  <p className="text-sm text-yellow-200/80">Building B - Basement</p>
                </div>
                <Badge className="bg-yellow-500 text-white">High</Badge>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-yellow-300 text-sm">Failure Probability</span>
                  <span className="text-yellow-300 font-bold">64%</span>
                </div>
                <Progress value={64} className="h-2" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-yellow-200/80">Predicted failure in</span>
                  <span className="text-yellow-300 font-medium">7-10 days</span>
                </div>
              </div>
              <Button 
                className="w-full mt-3 bg-yellow-600 hover:bg-yellow-700"
                onClick={() => onScheduleMaintenance('water-heater-2')}
              >
                <Clock className="h-4 w-4 mr-2" />
                Schedule Inspection
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/95 border-green-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Activity className="h-5 w-5 text-green-400" />
              Model Performance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-center">
                <Brain className="h-6 w-6 text-green-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-green-400">94.2%</div>
                <div className="text-sm text-green-300">Accuracy</div>
              </div>
              
              <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg text-center">
                <Target className="h-6 w-6 text-blue-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-blue-400">156</div>
                <div className="text-sm text-blue-300">Predictions</div>
              </div>
              
              <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg text-center">
                <Zap className="h-6 w-6 text-purple-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-purple-400">$24.7k</div>
                <div className="text-sm text-purple-300">Cost Saved</div>
              </div>
              
              <div className="p-3 bg-orange-500/10 border border-orange-500/30 rounded-lg text-center">
                <Clock className="h-6 w-6 text-orange-400 mx-auto mb-2" />
                <div className="text-xl font-bold text-orange-400">0.3s</div>
                <div className="text-sm text-orange-300">Response</div>
              </div>
            </div>

            <div className="p-4 bg-gray-800/50 rounded-lg">
              <h4 className="font-semibold text-white mb-3">Recent Predictions</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-300">Elevator Motor #1</span>
                  <span className="text-green-400">✓ Prevented</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-300">Boiler System #2</span>
                  <span className="text-green-400">✓ Prevented</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-300">Pump Station #3</span>
                  <span className="text-yellow-400">⚠ Monitoring</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Equipment Health Overview */}
      <Card className="bg-gray-900/95 border-blue-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Activity className="h-5 w-5 text-blue-400" />
            Equipment Health Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-green-300 font-medium">Healthy Equipment</span>
                <span className="text-green-400 text-xl font-bold">24</span>
              </div>
              <Progress value={75} className="h-2" />
              <p className="text-sm text-green-200/80 mt-2">75% of total equipment</p>
            </div>

            <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-yellow-300 font-medium">Needs Attention</span>
                <span className="text-yellow-400 text-xl font-bold">6</span>
              </div>
              <Progress value={19} className="h-2" />
              <p className="text-sm text-yellow-200/80 mt-2">19% of total equipment</p>
            </div>

            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-red-300 font-medium">Critical Risk</span>
                <span className="text-red-400 text-xl font-bold">2</span>
              </div>
              <Progress value={6} className="h-2" />
              <p className="text-sm text-red-200/80 mt-2">6% of total equipment</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Predictive Maintenance Schedule */}
      <Card className="bg-gray-900/95 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Clock className="h-5 w-5 text-purple-400" />
            Recommended Maintenance Schedule
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                <div>
                  <span className="text-white font-medium">HVAC Unit #3</span>
                  <p className="text-sm text-gray-400">Preventive maintenance required</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-red-400 font-medium">Today</div>
                <div className="text-sm text-gray-400">Critical</div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <div>
                  <span className="text-white font-medium">Water Heater #2</span>
                  <p className="text-sm text-gray-400">Inspection recommended</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-yellow-400 font-medium">This Week</div>
                <div className="text-sm text-gray-400">High Priority</div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <div>
                  <span className="text-white font-medium">Elevator System #1</span>
                  <p className="text-sm text-gray-400">Routine maintenance</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-green-400 font-medium">Next Week</div>
                <div className="text-sm text-gray-400">Scheduled</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PredictiveAnalytics;
