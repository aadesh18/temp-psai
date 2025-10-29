
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Target, 
  Brain, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle2,
  Clock,
  DollarSign,
  Zap
} from 'lucide-react';

interface AIDecisionEngineProps {
  maintenanceData: any[];
  teamMembers: any[];
  vendors: any[];
}

const AIDecisionEngine: React.FC<AIDecisionEngineProps> = ({
  maintenanceData,
  teamMembers,
  vendors
}) => {
  return (
    <div className="space-y-6 pt-12 md:pt-16 lg:pt-20">
      {/* AI Decision Engine Header */}
      <Card className="bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 border-red-500/30">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Target className="h-8 w-8 text-white" />
              <div>
                <CardTitle className="text-2xl text-white">AI Decision Engine</CardTitle>
                <p className="text-red-100">Smart decision support system</p>
              </div>
            </div>
            <Badge className="bg-green-500/20 text-green-300 border-green-500/50">
              Decision Ready
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Decision Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-gray-900/95 border-blue-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Brain className="h-5 w-5 text-blue-400" />
              Resource Allocation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <h4 className="font-semibold text-blue-300 mb-2">Team Assignment</h4>
              <p className="text-sm text-blue-200/80 mb-3">
                Optimize technician assignments for maximum efficiency
              </p>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-blue-300 text-sm">Confidence:</span>
                <Progress value={89} className="flex-1" />
                <span className="text-blue-300 text-sm">89%</span>
              </div>
              <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700">
                Apply Recommendation
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/95 border-green-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-400" />
              Cost Optimization
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <h4 className="font-semibold text-green-300 mb-2">Vendor Selection</h4>
              <p className="text-sm text-green-200/80 mb-3">
                Choose optimal vendors based on cost and performance
              </p>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-green-300 text-sm">Savings:</span>
                <span className="text-green-300 text-sm font-bold">$2,400</span>
              </div>
              <Button size="sm" className="w-full bg-green-600 hover:bg-green-700">
                Apply Selection
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/95 border-yellow-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Clock className="h-5 w-5 text-yellow-400" />
              Schedule Optimization
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <h4 className="font-semibold text-yellow-300 mb-2">Timeline Planning</h4>
              <p className="text-sm text-yellow-200/80 mb-3">
                Optimize maintenance schedules for minimal disruption
              </p>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-yellow-300 text-sm">Time Saved:</span>
                <span className="text-yellow-300 text-sm font-bold">4.5 hrs</span>
              </div>
              <Button size="sm" className="w-full bg-yellow-600 hover:bg-yellow-700">
                Optimize Schedule
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Decisions */}
      <Card className="bg-gray-900/95 border-red-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            Pending Decisions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-red-300">Emergency Response Protocol</h4>
                  <p className="text-sm text-red-200/80 mt-1">
                    Critical HVAC failure detected - immediate action required
                  </p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-2">
                      <span className="text-red-300 text-sm">Priority:</span>
                      <Badge className="bg-red-500 text-white">Critical</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-red-300 text-sm">ETA:</span>
                      <span className="text-red-300 text-sm font-bold">15 min</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Button size="sm" className="bg-red-600 hover:bg-red-700">
                    <Zap className="h-4 w-4 mr-1" />
                    Emergency Dispatch
                  </Button>
                  <Button size="sm" variant="outline">
                    View Options
                  </Button>
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-blue-300">Preventive Maintenance</h4>
                  <p className="text-sm text-blue-200/80 mt-1">
                    Schedule routine maintenance for 3 properties this week
                  </p>
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-2">
                      <span className="text-blue-300 text-sm">Properties:</span>
                      <span className="text-blue-300 text-sm font-bold">3</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-blue-300 text-sm">Estimated Cost:</span>
                      <span className="text-blue-300 text-sm font-bold">$1,200</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    <CheckCircle2 className="h-4 w-4 mr-1" />
                    Schedule All
                  </Button>
                  <Button size="sm" variant="outline">
                    Review Details
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Decision Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gray-900/95 border-purple-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-purple-400" />
              Decision Impact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Cost Reduction</span>
                <span className="text-green-400 font-semibold">+18.5%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Response Time</span>
                <span className="text-blue-400 font-semibold">-32%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-300">Resource Utilization</span>
                <span className="text-purple-400 font-semibold">+24%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/95 border-cyan-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Brain className="h-5 w-5 text-cyan-400" />
              AI Confidence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">Overall Accuracy</span>
                  <span className="text-cyan-400 font-semibold">94.2%</span>
                </div>
                <Progress value={94.2} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-300">Model Reliability</span>
                  <span className="text-green-400 font-semibold">97.8%</span>
                </div>
                <Progress value={97.8} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AIDecisionEngine;
