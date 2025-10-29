
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  AlertTriangle, 
  Brain, 
  Clock, 
  Users,
  Target,
  TrendingUp,
  Zap,
  CheckCircle2
} from 'lucide-react';

interface IntelligentTaskPrioritizationProps {
  tasks: any[];
  onUpdatePriority: (taskId: string, newPriority: string) => void;
  onAssignTask: (taskId: string, assigneeId: string) => void;
}

const IntelligentTaskPrioritization: React.FC<IntelligentTaskPrioritizationProps> = ({
  tasks,
  onUpdatePriority,
  onAssignTask
}) => {
  return (
    <div className="space-y-6 pt-12 md:pt-16 lg:pt-20">
      {/* Task Prioritization Header */}
      <Card className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 border-orange-500/30">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="h-8 w-8 text-white" />
              <div>
                <CardTitle className="text-2xl text-white">Intelligent Task Prioritization</CardTitle>
                <p className="text-orange-100">AI-powered task management and optimization</p>
              </div>
            </div>
            <Badge className="bg-green-500/20 text-green-300 border-green-500/50">
              AI Optimized
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Priority Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Critical Tasks */}
        <Card className="bg-gray-900/95 border-red-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              Critical Priority
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-red-300">HVAC Emergency</h4>
                  <p className="text-sm text-red-200/80">Unit failure - tenant complaints</p>
                </div>
                <Badge className="bg-red-500 text-white">Critical</Badge>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-red-400" />
                <span className="text-red-300 text-sm">Response: &lt;1 hour</span>
              </div>
              <Button size="sm" className="w-full bg-red-600 hover:bg-red-700">
                <Zap className="h-4 w-4 mr-1" />
                Emergency Dispatch
              </Button>
            </div>

            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-red-300">Water Leak</h4>
                  <p className="text-sm text-red-200/80">Basement flooding risk</p>
                </div>
                <Badge className="bg-red-500 text-white">Critical</Badge>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-red-400" />
                <span className="text-red-300 text-sm">Response: &lt;30 min</span>
              </div>
              <Button size="sm" className="w-full bg-red-600 hover:bg-red-700">
                <Users className="h-4 w-4 mr-1" />
                Assign Team
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* High Priority Tasks */}
        <Card className="bg-gray-900/95 border-yellow-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Target className="h-5 w-5 text-yellow-400" />
              High Priority
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-yellow-300">Elevator Maintenance</h4>
                  <p className="text-sm text-yellow-200/80">Scheduled preventive service</p>
                </div>
                <Badge className="bg-yellow-500 text-white">High</Badge>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-yellow-400" />
                <span className="text-yellow-300 text-sm">Due: Tomorrow</span>
              </div>
              <Button size="sm" className="w-full bg-yellow-600 hover:bg-yellow-700">
                Schedule Service
              </Button>
            </div>

            <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-yellow-300">Security System</h4>
                  <p className="text-sm text-yellow-200/80">Camera offline - requires repair</p>
                </div>
                <Badge className="bg-yellow-500 text-white">High</Badge>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-yellow-400" />
                <span className="text-yellow-300 text-sm">Due: This week</span>
              </div>
              <Button size="sm" className="w-full bg-yellow-600 hover:bg-yellow-700">
                Assign Technician
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Normal Priority Tasks */}
        <Card className="bg-gray-900/95 border-green-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-400" />
              Normal Priority
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-green-300">Landscaping</h4>
                  <p className="text-sm text-green-200/80">Monthly garden maintenance</p>
                </div>
                <Badge className="bg-green-500 text-white">Normal</Badge>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-green-400" />
                <span className="text-green-300 text-sm">Due: Next week</span>
              </div>
              <Button size="sm" className="w-full bg-green-600 hover:bg-green-700">
                Schedule Work
              </Button>
            </div>

            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-semibold text-green-300">Cleaning Service</h4>
                  <p className="text-sm text-green-200/80">Common area deep cleaning</p>
                </div>
                <Badge className="bg-green-500 text-white">Normal</Badge>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-green-400" />
                <span className="text-green-300 text-sm">Flexible timing</span>
              </div>
              <Button size="sm" className="w-full bg-green-600 hover:bg-green-700">
                Plan Schedule
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Optimization Insights */}
      <Card className="bg-gray-900/95 border-blue-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5 text-blue-400" />
            AI Optimization Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-white">Priority Recommendations</h4>
              <div className="space-y-3">
                <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-blue-400" />
                    <span className="text-blue-300 font-medium">Task Reordering</span>
                  </div>
                  <p className="text-sm text-blue-200/80">
                    Move elevator maintenance to critical - affects 200+ tenants
                  </p>
                  <Button size="sm" className="mt-2 bg-blue-600 hover:bg-blue-700">
                    Apply Recommendation
                  </Button>
                </div>

                <div className="p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-purple-400" />
                    <span className="text-purple-300 font-medium">Resource Optimization</span>
                  </div>
                  <p className="text-sm text-purple-200/80">
                    Assign same technician to 3 nearby tasks - save 2 hours travel
                  </p>
                  <Button size="sm" className="mt-2 bg-purple-600 hover:bg-purple-700">
                    Optimize Assignment
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-white">Performance Metrics</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Task Completion Rate</span>
                  <div className="flex items-center gap-2">
                    <Progress value={94} className="w-20" />
                    <span className="text-green-400 font-semibold">94%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Average Response Time</span>
                  <span className="text-blue-400 font-semibold">1.8 hours</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Resource Utilization</span>
                  <div className="flex items-center gap-2">
                    <Progress value={87} className="w-20" />
                    <span className="text-purple-400 font-semibold">87%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-300">Cost Efficiency</span>
                  <span className="text-green-400 font-semibold">+15.3%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Task Assignment Matrix */}
      <Card className="bg-gray-900/95 border-cyan-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Target className="h-5 w-5 text-cyan-400" />
            Smart Task Assignment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
                <h4 className="font-semibold text-cyan-300 mb-2">Skill Matching</h4>
                <p className="text-sm text-cyan-200/80 mb-3">
                  AI matches tasks to technician expertise
                </p>
                <div className="text-2xl font-bold text-cyan-400">98%</div>
                <div className="text-sm text-cyan-300">Match Accuracy</div>
              </div>

              <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                <h4 className="font-semibold text-green-300 mb-2">Route Optimization</h4>
                <p className="text-sm text-green-200/80 mb-3">
                  Minimize travel time between tasks
                </p>
                <div className="text-2xl font-bold text-green-400">2.3h</div>
                <div className="text-sm text-green-300">Time Saved Daily</div>
              </div>

              <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                <h4 className="font-semibold text-orange-300 mb-2">Load Balancing</h4>
                <p className="text-sm text-orange-200/80 mb-3">
                  Distribute workload evenly across team
                </p>
                <div className="text-2xl font-bold text-orange-400">89%</div>
                <div className="text-sm text-orange-300">Balance Score</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default IntelligentTaskPrioritization;
