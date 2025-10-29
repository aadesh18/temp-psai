
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2,
  Target,
  Zap
} from 'lucide-react';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';

interface AIInsightsProps {
  teamMembers: MaintenanceTeamMember[];
}

const AIInsights: React.FC<AIInsightsProps> = ({ teamMembers }) => {
  return (
    <div className="space-y-6">
      {/* AI Overview */}
      <Card className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-400" />
            AI-Powered Team Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">94%</div>
              <div className="text-sm text-gray-300">AI Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">127</div>
              <div className="text-sm text-gray-300">Optimizations Today</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">+23%</div>
              <div className="text-sm text-gray-300">Efficiency Gain</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-900/95 border-red-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="h-5 w-5 text-green-400" />
              Smart Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="h-4 w-4 text-green-400" />
                <span className="text-green-300 font-medium">Schedule Optimization</span>
              </div>
              <p className="text-sm text-gray-300">
                Shift Mike Rodriguez's start time to 7:30 AM for 15% better coverage during peak hours.
              </p>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4 text-blue-400" />
                <span className="text-blue-300 font-medium">Skill Development</span>
              </div>
              <p className="text-sm text-gray-300">
                Sarah Johnson shows aptitude for HVAC work. Consider certification training.
              </p>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-yellow-400" />
                <span className="text-yellow-300 font-medium">Workload Balance</span>
              </div>
              <p className="text-sm text-gray-300">
                David Chen is approaching overtime threshold. Consider redistributing tasks.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/95 border-red-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-400" />
              Predictive Analytics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-300">Equipment Failure Predictions</span>
                  <Badge variant="outline" className="text-orange-400 border-orange-400">
                    3 Alerts
                  </Badge>
                </div>
                <p className="text-xs text-gray-400">
                  HVAC Unit #12 likely to fail within 7 days
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-300">Demand Forecasting</span>
                  <Badge variant="outline" className="text-green-400 border-green-400">
                    Normal
                  </Badge>
                </div>
                <p className="text-xs text-gray-400">
                  Expected 15% increase in requests next week
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-300">Team Performance Trend</span>
                  <Badge variant="outline" className="text-blue-400 border-blue-400">
                    Improving
                  </Badge>
                </div>
                <p className="text-xs text-gray-400">
                  Overall team efficiency up 8% this month
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Machine Learning Insights */}
      <Card className="bg-gray-900/95 border-red-500/30">
        <CardHeader>
          <CardTitle className="text-white">AI Learning Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Dispatch Algorithm Accuracy</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-700 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                </div>
                <span className="text-green-400 font-medium">94%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Route Optimization</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                </div>
                <span className="text-blue-400 font-medium">87%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Predictive Maintenance</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-700 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '91%' }}></div>
                </div>
                <span className="text-purple-400 font-medium">91%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIInsights;
