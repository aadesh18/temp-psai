
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Brain, 
  AlertTriangle, 
  TrendingUp, 
  Zap, 
  CheckCircle2,
  Clock,
  Users,
  Target,
  Activity
} from 'lucide-react';

interface AICommandCenterProps {
  insights: any[];
  performanceMetrics: any;
  onTakeAction: (action: string, insight: any) => void;
}

const AICommandCenter: React.FC<AICommandCenterProps> = ({
  insights,
  performanceMetrics,
  onTakeAction
}) => {
  return (
    <div className="space-y-6 pt-12 md:pt-16 lg:pt-20">
      {/* AI Status Header */}
      <Card className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 border-purple-500/30">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Brain className="h-8 w-8 text-white" />
              <div>
                <CardTitle className="text-2xl text-white">AI Command Center</CardTitle>
                <p className="text-purple-100">Intelligent maintenance orchestration</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white font-medium">AI Active</span>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* AI Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* High Priority Insights */}
        <Card className="bg-gray-900/95 border-red-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              Critical AI Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <div className="flex items-start gap-3">
                <Brain className="h-5 w-5 text-red-400 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-semibold text-red-300">Equipment Failure Prediction</h4>
                  <p className="text-sm text-red-200/80 mt-1">
                    HVAC Unit #3 showing 87% failure probability within 72 hours
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Progress value={87} className="flex-1" />
                    <span className="text-red-300 text-sm font-medium">87%</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <Button 
                  size="sm" 
                  className="bg-red-600 hover:bg-red-700"
                  onClick={() => onTakeAction('schedule_maintenance', { equipment: 'HVAC Unit #3' })}
                >
                  Schedule Preventive
                </Button>
                <Button size="sm" variant="outline">
                  View Details
                </Button>
              </div>
            </div>

            <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <div className="flex items-start gap-3">
                <TrendingUp className="h-5 w-5 text-yellow-400 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-semibold text-yellow-300">Cost Optimization</h4>
                  <p className="text-sm text-yellow-200/80 mt-1">
                    Switch to Vendor B for plumbing work - 23% cost reduction
                  </p>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <Button 
                  size="sm" 
                  className="bg-yellow-600 hover:bg-yellow-700"
                  onClick={() => onTakeAction('optimize_vendor', { suggestion: 'vendor_b_plumbing' })}
                >
                  Apply Optimization
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Performance Metrics */}
        <Card className="bg-gray-900/95 border-blue-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-400" />
              AI Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-300 text-sm">Prediction Accuracy</p>
                    <p className="text-xl font-bold text-blue-400">94.2%</p>
                  </div>
                  <CheckCircle2 className="h-6 w-6 text-blue-400" />
                </div>
              </div>
              
              <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-300 text-sm">Cost Savings</p>
                    <p className="text-xl font-bold text-green-400">$12.4k</p>
                  </div>
                  <TrendingUp className="h-6 w-6 text-green-400" />
                </div>
              </div>

              <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-300 text-sm">Response Time</p>
                    <p className="text-xl font-bold text-purple-400">0.3s</p>
                  </div>
                  <Zap className="h-6 w-6 text-purple-400" />
                </div>
              </div>

              <div className="p-3 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-300 text-sm">Actions Taken</p>
                    <p className="text-xl font-bold text-orange-400">147</p>
                  </div>
                  <Target className="h-6 w-6 text-orange-400" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Recommendations */}
      <Card className="bg-gray-900/95 border-green-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5 text-green-400" />
            Smart Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-green-400" />
                <div>
                  <h4 className="font-medium text-green-300">Optimize Maintenance Schedule</h4>
                  <p className="text-sm text-green-200/80">Reschedule 3 tasks to reduce travel time by 40%</p>
                </div>
              </div>
              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                Apply
              </Button>
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-blue-400" />
                <div>
                  <h4 className="font-medium text-blue-300">Team Assignment Optimization</h4>
                  <p className="text-sm text-blue-200/80">Reassign 2 technicians based on expertise match</p>
                </div>
              </div>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                Apply
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AICommandCenter;
