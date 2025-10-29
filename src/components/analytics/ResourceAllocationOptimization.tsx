import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Target, 
  Users,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Clock,
  DollarSign,
  AlertTriangle,
  Activity,
  Zap
} from 'lucide-react';

const ResourceAllocationOptimization: React.FC = () => {
  const [resourceData, setResourceData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for resource allocation optimization
    const mockResourceData = {
      summary: {
        totalTeamMembers: 12,
        averageUtilization: 78,
        efficiencyScore: 92,
        costPerCompletion: 145
      },
      teamUtilization: [
        {
          id: 'team-1',
          name: 'HVAC Specialists',
          members: 4,
          utilization: 85,
          efficiency: 94,
          avgJobTime: '3.2 hours',
          jobsCompleted: 28,
          trend: 'up',
          bottlenecks: ['Equipment availability', 'Travel time'],
          recommendations: ['Add mobile inventory', 'Optimize routing']
        },
        {
          id: 'team-2', 
          name: 'Plumbing Team',
          members: 3,
          utilization: 92,
          efficiency: 89,
          avgJobTime: '2.8 hours',
          jobsCompleted: 35,
          trend: 'stable',
          bottlenecks: ['Emergency calls', 'Parts procurement'],
          recommendations: ['Emergency buffer time', 'Vendor partnerships']
        },
        {
          id: 'team-3',
          name: 'Electrical Crew',
          members: 3,
          utilization: 67,
          efficiency: 96,
          avgJobTime: '4.1 hours',
          jobsCompleted: 18,
          trend: 'down',
          bottlenecks: ['Permit delays', 'Inspection scheduling'],
          recommendations: ['Permit expediting', 'Inspector coordination']
        },
        {
          id: 'team-4',
          name: 'General Maintenance',
          members: 2,
          utilization: 88,
          efficiency: 91,
          avgJobTime: '1.5 hours',
          jobsCompleted: 42,
          trend: 'up',
          bottlenecks: ['Material shortages', 'Multi-property travel'],
          recommendations: ['Inventory management', 'Route optimization']
        }
      ],
      workloadDistribution: {
        currentWeek: [
          { day: 'Mon', planned: 8, actual: 9, efficiency: 94 },
          { day: 'Tue', planned: 10, actual: 8, efficiency: 88 },
          { day: 'Wed', planned: 12, actual: 11, efficiency: 96 },
          { day: 'Thu', planned: 9, actual: 10, efficiency: 92 },
          { day: 'Fri', planned: 11, actual: 12, efficiency: 85 },
          { day: 'Sat', planned: 6, actual: 7, efficiency: 89 },
          { day: 'Sun', planned: 3, actual: 2, efficiency: 98 }
        ],
        optimization: {
          rebalancingPotential: 15,
          crossTrainingNeeded: ['HVAC basics for General', 'Plumbing basics for Electrical'],
          peakHours: '10 AM - 2 PM',
          lowHours: '6 AM - 8 AM, 6 PM - 8 PM'
        }
      },
      optimizationOpportunities: [
        {
          title: 'Cross-Training Initiative',
          description: 'Train general maintenance staff in basic HVAC and plumbing',
          impact: 'High',
          savings: 8500,
          implementationTime: '6 weeks',
          utilizationImprovement: 12,
          efficiencyGain: 8
        },
        {
          title: 'Dynamic Scheduling',
          description: 'Implement AI-driven dynamic job scheduling',
          impact: 'Medium',
          savings: 5200,
          implementationTime: '4 weeks',
          utilizationImprovement: 8,
          efficiencyGain: 15
        },
        {
          title: 'Mobile Inventory System',
          description: 'Equip technicians with mobile parts inventory',
          impact: 'Medium',
          savings: 3800,
          implementationTime: '3 weeks',
          utilizationImprovement: 5,
          efficiencyGain: 12
        }
      ],
      seasonalAdjustments: {
        spring: { demandIncrease: 25, recommendedStaff: 14, focusAreas: ['HVAC', 'Plumbing'] },
        summer: { demandIncrease: 40, recommendedStaff: 16, focusAreas: ['HVAC', 'Electrical'] },
        fall: { demandIncrease: 15, recommendedStaff: 13, focusAreas: ['General', 'HVAC'] },
        winter: { demandIncrease: 30, recommendedStaff: 15, focusAreas: ['HVAC', 'Plumbing'] }
      }
    };

    setResourceData(mockResourceData);
    setLoading(false);
  }, []);

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 85) return 'text-green-400';
    if (utilization >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-400" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-400" />;
      default:
        return <BarChart3 className="h-4 w-4 text-yellow-400" />;
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-white/20 rounded w-1/4 mb-2"></div>
                <div className="h-6 bg-white/20 rounded w-1/2 mb-4"></div>
                <div className="h-4 bg-white/20 rounded w-3/4"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Target className="h-5 w-5" />
            Resource Allocation Optimization
          </CardTitle>
          <p className="text-white/60">
            AI-powered analysis of team utilization and resource optimization opportunities
          </p>
        </CardHeader>
      </Card>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Team Members</p>
                <p className="text-2xl font-bold text-white">{resourceData.summary.totalTeamMembers}</p>
              </div>
              <Users className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Avg Utilization</p>
                <p className="text-2xl font-bold text-white">{resourceData.summary.averageUtilization}%</p>
              </div>
              <Activity className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Efficiency Score</p>
                <p className="text-2xl font-bold text-white">{resourceData.summary.efficiencyScore}%</p>
              </div>
              <Zap className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Cost/Completion</p>
                <p className="text-2xl font-bold text-white">${resourceData.summary.costPerCompletion}</p>
              </div>
              <DollarSign className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Team Utilization Analysis */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Team Utilization Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {resourceData.teamUtilization.map((team: any) => (
              <div key={team.id} className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <h4 className="text-white font-medium">{team.name}</h4>
                    <Badge variant="outline" className="border-white/20 text-white">
                      {team.members} members
                    </Badge>
                    {getTrendIcon(team.trend)}
                  </div>
                  <div className="text-right">
                    <p className={`text-lg font-bold ${getUtilizationColor(team.utilization)}`}>
                      {team.utilization}%
                    </p>
                    <p className="text-white/60 text-sm">Utilization</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-white/60 text-sm">Efficiency</p>
                    <p className="text-white font-semibold">{team.efficiency}%</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Avg Job Time</p>
                    <p className="text-white font-semibold">{team.avgJobTime}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Jobs Completed</p>
                    <p className="text-white font-semibold">{team.jobsCompleted}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">This month</span>
                  </div>
                </div>

                {/* Utilization Bar */}
                <div className="mb-4">
                  <div className="flex justify-between mb-1">
                    <span className="text-white/70 text-sm">Current Utilization</span>
                    <span className="text-white text-sm">{team.utilization}%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        team.utilization >= 85 ? 'bg-green-400' :
                        team.utilization >= 70 ? 'bg-yellow-400' : 'bg-red-400'
                      }`}
                      style={{ width: `${team.utilization}%` }}
                    ></div>
                  </div>
                </div>

                {/* Bottlenecks */}
                <div className="mb-4">
                  <h5 className="text-white/80 font-medium mb-2 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-400" />
                    Current Bottlenecks
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {team.bottlenecks.map((bottleneck: string, index: number) => (
                      <Badge key={index} variant="outline" className="border-yellow-400 text-yellow-400">
                        {bottleneck}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div className="border-t border-white/10 pt-3">
                  <h5 className="text-white/80 font-medium mb-2">Recommendations</h5>
                  <div className="space-y-1">
                    {team.recommendations.map((rec: string, index: number) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                        <span className="text-white/70 text-sm">{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Optimization Opportunities */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Optimization Opportunities
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {resourceData.optimizationOpportunities.map((opportunity: any, index: number) => (
              <div key={index} className="p-4 bg-white/5 rounded-lg border border-white/10">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-white font-medium mb-1">{opportunity.title}</h4>
                    <p className="text-white/70 text-sm">{opportunity.description}</p>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={
                      opportunity.impact === 'High' 
                        ? 'border-green-400 text-green-400'
                        : 'border-yellow-400 text-yellow-400'
                    }
                  >
                    {opportunity.impact} Impact
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-white/60 text-sm">Annual Savings</p>
                    <p className="text-green-400 font-semibold">${opportunity.savings.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Implementation</p>
                    <p className="text-white font-semibold">{opportunity.implementationTime}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Utilization +</p>
                    <p className="text-blue-400 font-semibold">{opportunity.utilizationImprovement}%</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">Efficiency +</p>
                    <p className="text-purple-400 font-semibold">{opportunity.efficiencyGain}%</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Start Implementation
                  </Button>
                  <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Seasonal Adjustments */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Seasonal Resource Planning
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(resourceData.seasonalAdjustments).map(([season, data]: [string, any]) => (
              <div key={season} className="p-4 bg-white/5 rounded-lg border border-white/10">
                <h4 className="text-white font-medium mb-3 capitalize">{season}</h4>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-white/60 text-sm">Demand Increase</p>
                    <p className="text-yellow-400 font-semibold">+{data.demandIncrease}%</p>
                  </div>
                  
                  <div>
                    <p className="text-white/60 text-sm">Recommended Staff</p>
                    <p className="text-white font-semibold">{data.recommendedStaff} members</p>
                  </div>
                  
                  <div>
                    <p className="text-white/60 text-sm mb-2">Focus Areas</p>
                    <div className="space-y-1">
                      {data.focusAreas.map((area: string, index: number) => (
                        <Badge key={index} variant="outline" className="border-blue-400 text-blue-400 text-xs mr-1">
                          {area}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResourceAllocationOptimization;