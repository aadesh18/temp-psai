
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Star, 
  TrendingUp, 
  Clock, 
  Award, 
  Target,
  CheckCircle2,
  AlertTriangle,
  ThumbsUp
} from 'lucide-react';
import { MaintenanceTeamMember, TeamPerformanceMetrics } from '@/types/maintenanceTeam';
import { supabase } from '@/integrations/supabase/client';

interface TeamPerformanceProps {
  teamMembers: MaintenanceTeamMember[];
}

const TeamPerformance: React.FC<TeamPerformanceProps> = ({ teamMembers }) => {
  const [performanceData, setPerformanceData] = useState<TeamPerformanceMetrics[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPerformanceData();
  }, [teamMembers]);

  const fetchPerformanceData = async () => {
    try {
      // For demo purposes, we'll create mock performance data
      const mockData: TeamPerformanceMetrics[] = teamMembers.map((member, index) => ({
        id: `perf-${member.id}`,
        team_member_id: member.id,
        period_start: '2024-01-01',
        period_end: '2024-01-31',
        insite22_score: 75 + Math.random() * 25, // Random score between 75-100
        jobs_completed: Math.floor(15 + Math.random() * 20), // 15-35 jobs
        avg_response_time: '00:25:00', // Mock response time
        avg_completion_time: '02:30:00', // Mock completion time
        first_time_fix_rate: 80 + Math.random() * 20, // 80-100%
        customer_satisfaction_avg: 4.0 + Math.random() * 1.0, // 4.0-5.0
        efficiency_score: 70 + Math.random() * 30, // 70-100
        safety_incidents: Math.floor(Math.random() * 3), // 0-2 incidents
        training_hours: Math.floor(5 + Math.random() * 15), // 5-20 hours
        overtime_hours: Math.floor(Math.random() * 20), // 0-20 hours
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }));

      setPerformanceData(mockData);
    } catch (error) {
      console.error('Error fetching performance data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 80) return 'text-blue-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getPerformanceBadge = (score: number) => {
    if (score >= 95) return { label: 'Exceptional', color: 'bg-green-500' };
    if (score >= 90) return { label: 'Excellent', color: 'bg-blue-500' };
    if (score >= 80) return { label: 'Good', color: 'bg-yellow-500' };
    if (score >= 70) return { label: 'Average', color: 'bg-orange-500' };
    return { label: 'Needs Improvement', color: 'bg-red-500' };
  };

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // Calculate team averages
  const teamAverages = {
    insite22: performanceData.reduce((acc, p) => acc + p.insite22_score, 0) / performanceData.length,
    satisfaction: performanceData.reduce((acc, p) => acc + p.customer_satisfaction_avg, 0) / performanceData.length,
    fixRate: performanceData.reduce((acc, p) => acc + p.first_time_fix_rate, 0) / performanceData.length,
    jobs: performanceData.reduce((acc, p) => acc + p.jobs_completed, 0)
  };

  return (
    <div className="space-y-6">
      {/* Team Overview */}
      <Card className="bg-gradient-to-r from-green-500/20 to-blue-500/20 border-green-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Award className="h-5 w-5 text-green-400" />
            Team Performance Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">
                {teamAverages.insite22.toFixed(1)}
              </div>
              <div className="text-sm text-gray-300">Avg InSITE22 Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">
                {teamAverages.satisfaction.toFixed(1)}★
              </div>
              <div className="text-sm text-gray-300">Customer Rating</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">
                {teamAverages.fixRate.toFixed(0)}%
              </div>
              <div className="text-sm text-gray-300">First-Time Fix</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400">
                {teamAverages.jobs}
              </div>
              <div className="text-sm text-gray-300">Total Jobs</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Individual Performance Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {teamMembers.map((member) => {
          const performance = performanceData.find(p => p.team_member_id === member.id);
          if (!performance) return null;

          const badge = getPerformanceBadge(performance.insite22_score);

          return (
            <Card key={member.id} className="bg-gray-900/95 border-red-500/30">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white">{member.name}</CardTitle>
                    <p className="text-gray-400">{member.employee_id}</p>
                  </div>
                  <Badge className={`${badge.color} text-white`}>
                    {badge.label}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* InSITE22 Score */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-300">InSITE22 Score</span>
                    <span className={`text-xl font-bold ${getPerformanceColor(performance.insite22_score)}`}>
                      {performance.insite22_score.toFixed(1)}
                    </span>
                  </div>
                  <Progress value={performance.insite22_score} className="h-2" />
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 className="h-4 w-4 text-green-400" />
                      <span className="text-xs text-gray-400">Jobs Done</span>
                    </div>
                    <div className="text-lg font-bold text-white">{performance.jobs_completed}</div>
                  </div>
                  
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="h-4 w-4 text-blue-400" />
                      <span className="text-xs text-gray-400">Avg Response</span>
                    </div>
                    <div className="text-lg font-bold text-white">25m</div>
                  </div>
                  
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Target className="h-4 w-4 text-purple-400" />
                      <span className="text-xs text-gray-400">Fix Rate</span>
                    </div>
                    <div className="text-lg font-bold text-white">{performance.first_time_fix_rate.toFixed(0)}%</div>
                  </div>
                  
                  <div className="bg-gray-800/50 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <ThumbsUp className="h-4 w-4 text-yellow-400" />
                      <span className="text-xs text-gray-400">Rating</span>
                    </div>
                    <div className="text-lg font-bold text-white">{performance.customer_satisfaction_avg.toFixed(1)}★</div>
                  </div>
                </div>

                {/* Safety & Training */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    {performance.safety_incidents === 0 ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-green-400" />
                        <span className="text-green-400">No Safety Incidents</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-4 w-4 text-yellow-400" />
                        <span className="text-yellow-400">{performance.safety_incidents} Incidents</span>
                      </>
                    )}
                  </div>
                  <div className="text-gray-400">
                    {performance.training_hours}h Training
                  </div>
                </div>

                {/* Performance Trend */}
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <span className="text-green-400">Performance trending up 8% this month</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Performance Leaderboard */}
      <Card className="bg-gray-900/95 border-red-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-400" />
            Performance Leaderboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {performanceData
              .sort((a, b) => b.insite22_score - a.insite22_score)
              .map((performance, index) => {
                const member = teamMembers.find(m => m.id === performance.team_member_id);
                if (!member) return null;

                return (
                  <div key={performance.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                        index === 0 ? 'bg-yellow-500' : 
                        index === 1 ? 'bg-gray-400' : 
                        index === 2 ? 'bg-orange-600' : 'bg-gray-600'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-medium text-white">{member.name}</p>
                        <p className="text-sm text-gray-400">{member.employee_id}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg font-bold ${getPerformanceColor(performance.insite22_score)}`}>
                        {performance.insite22_score.toFixed(1)}
                      </p>
                      <p className="text-sm text-gray-400">{performance.jobs_completed} jobs</p>
                    </div>
                  </div>
                );
              })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TeamPerformance;
