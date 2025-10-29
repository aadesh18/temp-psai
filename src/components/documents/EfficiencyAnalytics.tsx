
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  Brain, 
  Clock, 
  Users, 
  FileText, 
  Target,
  Zap,
  Star,
  Activity,
  BarChart3,
  PieChart,
  Download,
  Calendar
} from 'lucide-react';

const EfficiencyAnalytics: React.FC = () => {
  const metrics = [
    {
      title: 'Average Resolution Time',
      value: '23 min',
      change: '-47%',
      trend: 'down',
      description: 'Time saved through AI document assistance',
      icon: Clock,
      color: 'text-green-500'
    },
    {
      title: 'Knowledge Base Usage',
      value: '1,293',
      change: '+156%',
      trend: 'up',
      description: 'Monthly knowledge base queries',
      icon: Brain,
      color: 'text-purple-500'
    },
    {
      title: 'Document Efficiency Score',
      value: '94%',
      change: '+23%',
      trend: 'up',
      description: 'AI-calculated efficiency rating',
      icon: Target,
      color: 'text-blue-500'
    },
    {
      title: 'Team Productivity',
      value: '+31%',
      change: '+8%',
      trend: 'up',
      description: 'Overall productivity improvement',
      icon: TrendingUp,
      color: 'text-orange-500'
    }
  ];

  const topDocuments = [
    { name: 'HVAC Filter Replacement Guide', accesses: 1247, efficiency: 96, type: 'manual' },
    { name: 'Emergency Shutdown Procedures', accesses: 892, efficiency: 98, type: 'procedure' },
    { name: 'Electrical Safety Checklist', accesses: 734, efficiency: 94, type: 'checklist' },
    { name: 'Plumbing Repair Video Series', accesses: 567, efficiency: 91, type: 'video' },
    { name: 'Equipment Diagnostic Flowchart', accesses: 456, efficiency: 93, type: 'manual' }
  ];

  const teamEfficiency = [
    { name: 'Mike Johnson', role: 'Senior Technician', efficiency: 97, timesSaved: 234, improvements: 12 },
    { name: 'Sarah Chen', role: 'Safety Manager', efficiency: 95, timesSaved: 189, improvements: 8 },
    { name: 'Tom Wilson', role: 'Master Plumber', efficiency: 93, timesSaved: 156, improvements: 15 },
    { name: 'Lisa Rodriguez', role: 'Electrical Supervisor', efficiency: 96, timesSaved: 201, improvements: 11 },
    { name: 'Carlos Martinez', role: 'Field Supervisor', efficiency: 91, timesSaved: 143, improvements: 7 }
  ];

  const aiInsights = [
    {
      type: 'optimization',
      title: 'Document Gap Identified',
      description: 'AI detected 23% of support requests could be resolved with better plumbing documentation',
      impact: 'High',
      action: 'Create comprehensive plumbing troubleshooting guide'
    },
    {
      type: 'trend',
      title: 'Seasonal Pattern Detected',
      description: 'HVAC documentation usage increases 340% during summer months',
      impact: 'Medium',
      action: 'Prepare enhanced HVAC resources for peak season'
    },
    {
      type: 'efficiency',
      title: 'Training Opportunity',
      description: 'Video content shows 45% higher retention rates than text-only procedures',
      impact: 'High',
      action: 'Convert top 10 procedures to video format'
    },
    {
      type: 'collaboration',
      title: 'Knowledge Sharing Success',
      description: 'Team-contributed updates increased procedure accuracy by 28%',
      impact: 'Medium',
      action: 'Expand collaborative editing features'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gray-700/50`}>
                    <Icon className={`h-6 w-6 ${metric.color}`} />
                  </div>
                  <Badge className={`${
                    metric.trend === 'up' ? 'bg-green-600' : 'bg-red-600'
                  } text-white`}>
                    {metric.change}
                  </Badge>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white mb-1">{metric.value}</p>
                  <p className="text-sm font-medium text-gray-300 mb-2">{metric.title}</p>
                  <p className="text-xs text-gray-400">{metric.description}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performing Documents */}
        <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-500" />
              Top Performing Documents
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {topDocuments.map((doc, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-700/30">
                <div className="flex-1">
                  <p className="font-medium text-white text-sm">{doc.name}</p>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-gray-400">{doc.accesses} accesses</span>
                    <Badge variant="outline" className="text-xs">
                      {doc.type}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-green-400">
                    <TrendingUp className="h-3 w-3" />
                    <span className="text-sm font-medium">{doc.efficiency}%</span>
                  </div>
                  <p className="text-xs text-gray-400">efficiency</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Team Efficiency Rankings */}
        <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-500" />
              Team Efficiency Rankings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {teamEfficiency.map((member, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-700/30">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-600 text-white text-sm font-medium">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-white text-sm">{member.name}</p>
                    <p className="text-xs text-gray-400">{member.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-green-400">
                    <Target className="h-3 w-3" />
                    <span className="text-sm font-medium">{member.efficiency}%</span>
                  </div>
                  <p className="text-xs text-gray-400">{member.timesSaved} hrs saved</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* AI Insights & Recommendations */}
      <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-500" />
            AI-Powered Insights & Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {aiInsights.map((insight, index) => (
            <div key={index} className="p-4 rounded-lg bg-gray-700/30 border border-gray-600/30">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-purple-600/20">
                    <Brain className="h-4 w-4 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-white">{insight.title}</h4>
                    <Badge className={`text-xs mt-1 ${
                      insight.impact === 'High' ? 'bg-red-600' : 'bg-yellow-600'
                    } text-white`}>
                      {insight.impact} Impact
                    </Badge>
                  </div>
                </div>
                <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                  <Zap className="h-3 w-3 mr-1" />
                  Apply
                </Button>
              </div>
              
              <p className="text-sm text-gray-300 mb-3">{insight.description}</p>
              
              <div className="flex items-center gap-2 text-xs text-blue-300">
                <Target className="h-3 w-3" />
                <span className="font-medium">Recommended Action:</span>
                <span>{insight.action}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Export & Reporting */}
      <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-green-500" />
            Analytics Export & Reporting
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
              <Download className="h-4 w-4" />
              Export Efficiency Report
            </Button>
            <Button variant="outline" className="flex items-center gap-2 border-gray-600 text-gray-300">
              <Calendar className="h-4 w-4" />
              Schedule Monthly Report
            </Button>
            <Button variant="outline" className="flex items-center gap-2 border-gray-600 text-gray-300">
              <PieChart className="h-4 w-4" />
              Custom Analytics
            </Button>
          </div>
          
          <div className="mt-4 p-3 rounded-lg bg-green-600/10 border border-green-600/20">
            <div className="flex items-center gap-2 text-green-300">
              <Activity className="h-4 w-4" />
              <span className="text-sm font-medium">
                System Health: Excellent • 99.2% uptime • All AI services operational
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EfficiencyAnalytics;
