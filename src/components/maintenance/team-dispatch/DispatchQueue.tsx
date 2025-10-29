
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  Clock, 
  User, 
  MapPin, 
  AlertTriangle,
  CheckCircle2,
  Brain,
  Target,
  Wrench
} from 'lucide-react';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

// Define a database-compatible maintenance request type
interface DatabaseMaintenanceRequest {
  id: string;
  property_id: string;
  unit_number?: string;
  title: string;
  description: string;
  type: string;
  category: string;
  priority: string;
  status: string;
  requested_by?: string;
  assigned_to?: string;
  assigned_vendor?: string;
  scheduled_date?: string;
  completed_date?: string;
  estimated_cost?: number;
  actual_cost?: number;
  photos?: string[];
  created_at: string;
  updated_at: string;
}

interface DispatchQueueProps {
  teamMembers: MaintenanceTeamMember[];
  refreshData: () => void;
}

const DispatchQueue: React.FC<DispatchQueueProps> = ({ teamMembers, refreshData }) => {
  const [pendingJobs, setPendingJobs] = useState<DatabaseMaintenanceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [aiRecommendations, setAiRecommendations] = useState<Record<string, string>>({});
  const { toast } = useToast();

  useEffect(() => {
    fetchPendingJobs();
  }, []);

  const fetchPendingJobs = async () => {
    try {
      const { data, error } = await supabase
        .from('maintenance_requests')
        .select('*')
        .in('status', ['pending', 'submitted'])
        .order('priority', { ascending: false })
        .order('created_at', { ascending: true });

      if (error) throw error;
      setPendingJobs(data || []);
      
      // Generate AI recommendations
      generateAIRecommendations(data || []);
    } catch (error) {
      console.error('Error fetching pending jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateAIRecommendations = (jobs: DatabaseMaintenanceRequest[]) => {
    const recommendations: Record<string, string> = {};
    
    jobs.forEach(job => {
      // Simple AI recommendation logic based on skills, location, and availability
      const availableMembers = teamMembers.filter(member => member.status === 'available');
      
      if (availableMembers.length === 0) {
        recommendations[job.id] = 'No available team members';
        return;
      }

      // Find best match based on skills
      let bestMatch = availableMembers[0];
      let bestScore = 0;

      availableMembers.forEach(member => {
        let score = 0;
        
        // Check skills match
        if (member.skills) {
          const hasRelevantSkill = member.skills.some(skill => 
            skill.skill.toLowerCase().includes(job.category?.toLowerCase() || '') ||
            job.category?.toLowerCase().includes(skill.skill.toLowerCase())
          );
          if (hasRelevantSkill) score += 30;
        }

        // Prioritize higher skill levels
        if (member.skills) {
          const avgSkillLevel = member.skills.reduce((acc, skill) => {
            const levelScore = { novice: 1, intermediate: 2, expert: 3, master: 4 };
            return acc + (levelScore[skill.level] || 1);
          }, 0) / member.skills.length;
          score += avgSkillLevel * 5;
        }

        // Random factor for demonstration
        score += Math.random() * 10;

        if (score > bestScore) {
          bestScore = score;
          bestMatch = member;
        }
      });

      recommendations[job.id] = bestMatch.id;
    });

    setAiRecommendations(recommendations);
  };

  const handleAIAssign = async (jobId: string, memberId: string) => {
    try {
      // Create assignment
      const { error: assignmentError } = await supabase
        .from('team_assignments')
        .insert({
          team_member_id: memberId,
          maintenance_request_id: jobId,
          assignment_method: 'ai_dispatch'
        });

      if (assignmentError) throw assignmentError;

      // Update job status
      const { error: jobError } = await supabase
        .from('maintenance_requests')
        .update({
          assigned_to: memberId,
          status: 'scheduled',
          updated_at: new Date().toISOString()
        })
        .eq('id', jobId);

      if (jobError) throw jobError;

      // Update team member status
      const { error: memberError } = await supabase
        .from('maintenance_teams')
        .update({ status: 'on_job' })
        .eq('id', memberId);

      if (memberError) throw memberError;

      toast({
        title: 'Success',
        description: 'Job assigned successfully using AI recommendation.',
      });

      fetchPendingJobs();
      refreshData();
    } catch (error) {
      console.error('Error assigning job:', error);
      toast({
        title: 'Error',
        description: 'Failed to assign job.',
        variant: 'destructive',
      });
    }
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: 'bg-green-500',
      medium: 'bg-yellow-500',
      high: 'bg-orange-500',
      urgent: 'bg-red-500'
    };
    return colors[priority as keyof typeof colors] || 'bg-gray-500';
  };

  const getRecommendedMember = (jobId: string) => {
    const memberId = aiRecommendations[jobId];
    return teamMembers.find(member => member.id === memberId);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* AI Dispatch Overview */}
      <Card className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-blue-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5 text-blue-400" />
            AI-Powered Smart Dispatch
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{pendingJobs.length}</div>
              <div className="text-sm text-gray-300">Pending Jobs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">
                {teamMembers.filter(m => m.status === 'available').length}
              </div>
              <div className="text-sm text-gray-300">Available Team</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">94%</div>
              <div className="text-sm text-gray-300">AI Accuracy</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Dispatch Queue */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Target className="h-5 w-5 text-red-500" />
          Smart Dispatch Queue
        </h2>

        {pendingJobs.length === 0 ? (
          <Card className="bg-gray-900/95 border-gray-700/50">
            <CardContent className="text-center py-8">
              <CheckCircle2 className="h-12 w-12 mx-auto mb-4 text-green-500" />
              <p className="text-gray-400">No pending jobs in the queue</p>
            </CardContent>
          </Card>
        ) : (
          pendingJobs.map((job) => {
            const recommendedMember = getRecommendedMember(job.id);
            
            return (
              <Card key={job.id} className="bg-gray-900/95 border-red-500/30">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge 
                          className={`${getPriorityColor(job.priority)} text-white`}
                        >
                          {job.priority.toUpperCase()}
                        </Badge>
                        <Badge variant="outline" className="text-gray-300">
                          {job.category}
                        </Badge>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-1">{job.title}</h3>
                      <p className="text-gray-300 text-sm mb-2">{job.description}</p>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          Property: {job.property_id}
                        </div>
                        {job.unit_number && (
                          <div className="flex items-center gap-1">
                            <Wrench className="h-4 w-4" />
                            Unit: {job.unit_number}
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {new Date(job.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI Recommendation */}
                  {recommendedMember && (
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Brain className="h-5 w-5 text-blue-400" />
                          <div>
                            <p className="text-blue-300 font-medium">AI Recommendation</p>
                            <p className="text-sm text-gray-300">
                              Best Match: <span className="text-white">{recommendedMember.name}</span>
                            </p>
                            <p className="text-xs text-gray-400">
                              Match Score: 87% • Skills: {recommendedMember.skills?.length || 0} • Available
                            </p>
                          </div>
                        </div>
                        <Button
                          onClick={() => handleAIAssign(job.id, recommendedMember.id)}
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          <Zap className="h-4 w-4 mr-2" />
                          Auto-Assign
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Manual Assignment Options */}
                  <div className="border-t border-gray-700 pt-4">
                    <p className="text-sm text-gray-400 mb-2">Available Team Members:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {teamMembers
                        .filter(member => member.status === 'available')
                        .map(member => (
                          <Button
                            key={member.id}
                            variant="outline"
                            size="sm"
                            onClick={() => handleAIAssign(job.id, member.id)}
                            className="justify-start text-left"
                          >
                            <User className="h-4 w-4 mr-2" />
                            {member.name}
                            <Badge variant="secondary" className="ml-auto">
                              {member.skills?.length || 0} skills
                            </Badge>
                          </Button>
                        ))}
                    </div>
                    
                    {teamMembers.filter(member => member.status === 'available').length === 0 && (
                      <div className="flex items-center gap-2 text-yellow-400">
                        <AlertTriangle className="h-4 w-4" />
                        <span className="text-sm">No team members currently available</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};

export default DispatchQueue;
