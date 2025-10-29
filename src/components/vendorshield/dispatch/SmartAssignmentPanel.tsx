import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Target, 
  MapPin, 
  Clock, 
  Star, 
  Zap,
  User,
  Activity,
  CheckCircle
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface Technician {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar_url?: string;
  current_location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  availability_status: 'available' | 'busy' | 'offline';
  skills: string[];
  current_job_id?: string;
  rating: number;
  jobs_completed: number;
  distance_from_job?: number;
  estimated_arrival?: number;
  skill_match_score?: number;
}

interface SmartAssignmentPanelProps {
  technicians: Technician[];
  onAssignJob: (jobId: string, technicianId: string, method: string) => void;
  loading: boolean;
}

const SmartAssignmentPanel: React.FC<SmartAssignmentPanelProps> = ({
  technicians,
  onAssignJob,
  loading
}) => {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [selectedTechnician, setSelectedTechnician] = useState<string | null>(null);

  const getAvailabilityColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getAIRecommendation = (tech: Technician) => {
    const factors = [];
    let score = 0;

    if (tech.availability_status === 'available') {
      factors.push('Available');
      score += 30;
    }

    if (tech.distance_from_job && tech.distance_from_job < 10) {
      factors.push('Near location');
      score += 25;
    }

    if (tech.skill_match_score && tech.skill_match_score > 80) {
      factors.push('Skill match');
      score += 25;
    }

    if (tech.rating >= 4.5) {
      factors.push('High rating');
      score += 20;
    }

    return { factors, score };
  };

  const availableTechnicians = technicians.filter(tech => tech.availability_status === 'available');
  const recommendedTechnicians = availableTechnicians
    .map(tech => ({ ...tech, recommendation: getAIRecommendation(tech) }))
    .sort((a, b) => b.recommendation.score - a.recommendation.score);

  const handleAssignment = (method: 'manual' | 'ai_recommendation') => {
    if (selectedJob && selectedTechnician) {
      onAssignJob(selectedJob, selectedTechnician, method);
      setSelectedJob(null);
      setSelectedTechnician(null);
    }
  };

  if (loading) {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20 h-[600px]">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Target className="h-5 w-5" />
            Smart Assignment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="flex-1">
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20 h-[600px] overflow-hidden">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Target className="h-5 w-5" />
          Smart Assignment
          {recommendedTechnicians.length > 0 && (
            <Badge variant="outline" className="border-white/20 text-white ml-auto">
              <Zap className="h-3 w-3 mr-1" />
              AI Powered
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="h-[500px] overflow-y-auto px-6 pb-6">
          {recommendedTechnicians.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-12 text-center">
              <User className="h-12 w-12 text-white/40 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">No Available Technicians</h3>
              <p className="text-white/60 text-sm">
                All technicians are currently busy or offline
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* AI Recommendation Header */}
              {recommendedTechnicians[0] && recommendedTechnicians[0].recommendation.score > 70 && (
                <div className="p-3 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-lg mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="h-4 w-4 text-blue-400" />
                    <span className="text-white font-semibold text-sm">AI Recommendation</span>
                    <Badge variant="secondary" className="text-xs">
                      {recommendedTechnicians[0].recommendation.score}% Match
                    </Badge>
                  </div>
                  <p className="text-white/70 text-xs">
                    Based on availability, location, skills, and performance
                  </p>
                </div>
              )}

              {recommendedTechnicians.map((tech, index) => {
                const isRecommended = index === 0 && tech.recommendation.score > 70;
                const isSelected = selectedTechnician === tech.id;

                return (
                  <div
                    key={tech.id}
                    className={`p-4 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600/20 border-blue-500/50'
                        : isRecommended
                        ? 'bg-white/10 border-blue-500/30'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                    onClick={() => setSelectedTechnician(isSelected ? null : tech.id)}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={tech.avatar_url} />
                            <AvatarFallback className="bg-white/20 text-white">
                              {tech.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                            getAvailabilityColor(tech.availability_status)
                          }`} />
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-white text-sm">{tech.name}</h4>
                          <div className="flex items-center gap-2 text-white/60 text-xs">
                            <Star className="h-3 w-3 text-yellow-400" />
                            <span>{tech.rating.toFixed(1)}</span>
                            <span>•</span>
                            <span>{tech.jobs_completed} jobs</span>
                          </div>
                        </div>
                      </div>

                      {isRecommended && (
                        <Badge className="bg-blue-600 text-white text-xs">
                          <Zap className="h-3 w-3 mr-1" />
                          Best Match
                        </Badge>
                      )}
                    </div>

                    {/* Details */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Badge 
                          variant="outline" 
                          className={`border-white/20 text-xs ${
                            tech.availability_status === 'available' 
                              ? 'text-green-400 border-green-400' 
                              : 'text-yellow-400 border-yellow-400'
                          }`}
                        >
                          {tech.availability_status.toUpperCase()}
                        </Badge>
                        
                        {tech.distance_from_job && (
                          <div className="flex items-center gap-1 text-white/60 text-xs">
                            <MapPin className="h-3 w-3" />
                            <span>{tech.distance_from_job.toFixed(1)}mi away</span>
                          </div>
                        )}
                      </div>

                      {tech.estimated_arrival && (
                        <div className="flex items-center gap-1 text-white/60 text-xs">
                          <Clock className="h-3 w-3" />
                          <span>Est. arrival: {tech.estimated_arrival}min</span>
                        </div>
                      )}

                      {/* Skills */}
                      <div className="flex flex-wrap gap-1">
                        {tech.skills.slice(0, 3).map((skill) => (
                          <Badge 
                            key={skill} 
                            variant="secondary" 
                            className="text-xs bg-white/10 text-white/80"
                          >
                            {skill}
                          </Badge>
                        ))}
                        {tech.skills.length > 3 && (
                          <Badge variant="secondary" className="text-xs bg-white/10 text-white/60">
                            +{tech.skills.length - 3} more
                          </Badge>
                        )}
                      </div>

                      {/* AI Recommendation Factors */}
                      {tech.recommendation.factors.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-2 border-t border-white/10">
                          {tech.recommendation.factors.map((factor) => (
                            <Badge 
                              key={factor} 
                              variant="outline" 
                              className="text-xs border-blue-400/30 text-blue-300"
                            >
                              <CheckCircle className="h-3 w-3 mr-1" />
                              {factor}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Assignment Actions */}
        {selectedTechnician && (
          <div className="p-4 border-t border-white/20 bg-white/5">
            <div className="flex gap-2">
              <Button
                onClick={() => handleAssignment('ai_recommendation')}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                <Zap className="h-4 w-4 mr-2" />
                AI Assign
              </Button>
              <Button
                onClick={() => handleAssignment('manual')}
                variant="outline"
                className="flex-1 border-white/20 text-white hover:bg-white/10"
              >
                Manual Assign
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SmartAssignmentPanel;