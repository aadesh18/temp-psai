import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Activity, 
  MapPin, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Navigation,
  Phone,
  MessageSquare
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface Technician {
  id: string;
  name: string;
  avatar_url?: string;
  current_location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  availability_status: 'available' | 'busy' | 'offline';
  current_job?: {
    id: string;
    title: string;
    address: string;
    started_at: string;
    estimated_completion: string;
    progress_percentage: number;
  };
  phone?: string;
}

interface Job {
  id: string;
  title: string;
  status: string;
  assigned_to?: string;
  started_at?: string;
  estimated_completion?: string;
}

interface LiveStatusBoardProps {
  technicians: Technician[];
  jobs: Job[];
  onStatusUpdate: (jobId: string, status: string) => void;
  loading: boolean;
}

const LiveStatusBoard: React.FC<LiveStatusBoardProps> = ({
  technicians,
  jobs,
  onStatusUpdate,
  loading
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'en_route': return 'bg-blue-500';
      case 'on_site': return 'bg-orange-500';
      case 'busy': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 75) return 'bg-green-500';
    if (percentage >= 50) return 'bg-yellow-500';
    if (percentage >= 25) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getTimeRemaining = (estimatedCompletion: string) => {
    const completion = new Date(estimatedCompletion);
    const now = new Date();
    const diffInMinutes = Math.floor((completion.getTime() - now.getTime()) / 60000);
    
    if (diffInMinutes <= 0) return 'Overdue';
    if (diffInMinutes < 60) return `${diffInMinutes}m left`;
    return `${Math.floor(diffInMinutes / 60)}h ${diffInMinutes % 60}m left`;
  };

  const activeTechnicians = technicians.filter(tech => 
    tech.availability_status !== 'offline' && tech.current_job
  );

  if (loading) {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20 h-[600px]">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Live Status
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
          <Activity className="h-5 w-5" />
          Live Status
          <Badge variant="outline" className="border-white/20 text-white ml-auto">
            {activeTechnicians.length} Active
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="h-[500px] overflow-y-auto px-6 pb-6">
          {activeTechnicians.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-12 text-center">
              <Activity className="h-12 w-12 text-white/40 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">No Active Jobs</h3>
              <p className="text-white/60 text-sm">
                All technicians are available or offline
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {activeTechnicians.map((tech) => {
                const job = tech.current_job;
                if (!job) return null;

                const isOverdue = job.estimated_completion && 
                  new Date(job.estimated_completion) < new Date();

                return (
                  <div
                    key={tech.id}
                    className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-all"
                  >
                    {/* Technician Header */}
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
                            getStatusColor(tech.availability_status)
                          }`} />
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-white text-sm">{tech.name}</h4>
                          <Badge 
                            variant="outline" 
                            className={`text-xs border-white/20 ${
                              tech.availability_status === 'busy' 
                                ? 'text-yellow-400 border-yellow-400'
                                : 'text-green-400 border-green-400'
                            }`}
                          >
                            {tech.availability_status.replace('_', ' ').toUpperCase()}
                          </Badge>
                        </div>
                      </div>

                      {/* Quick Actions */}
                      <div className="flex items-center gap-2">
                        {tech.phone && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0 text-white/60 hover:text-white hover:bg-white/10"
                          >
                            <Phone className="h-4 w-4" />
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0 text-white/60 hover:text-white hover:bg-white/10"
                        >
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Current Job */}
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h5 className="font-medium text-white text-sm mb-1">{job.title}</h5>
                          <div className="flex items-center gap-1 text-white/60 text-xs mb-2">
                            <MapPin className="h-3 w-3" />
                            <span>{job.address}</span>
                          </div>
                        </div>
                        
                        {isOverdue && (
                          <Badge variant="destructive" className="text-xs">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            Overdue
                          </Badge>
                        )}
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-white/60">Progress</span>
                          <span className="text-white">{job.progress_percentage}%</span>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all ${getProgressColor(job.progress_percentage)}`}
                            style={{ width: `${job.progress_percentage}%` }}
                          />
                        </div>
                      </div>

                      {/* Time Information */}
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1 text-white/60">
                          <Clock className="h-3 w-3" />
                          <span>Started: {formatTime(job.started_at)}</span>
                        </div>
                        
                        <div className={`flex items-center gap-1 ${
                          isOverdue ? 'text-red-400' : 'text-white/60'
                        }`}>
                          <Clock className="h-3 w-3" />
                          <span>{getTimeRemaining(job.estimated_completion)}</span>
                        </div>
                      </div>

                      {/* Current Location */}
                      {tech.current_location && (
                        <div className="flex items-center gap-1 text-white/60 text-xs">
                          <Navigation className="h-3 w-3" />
                          <span>
                            {tech.current_location.address || 
                             `${tech.current_location.latitude.toFixed(4)}, ${tech.current_location.longitude.toFixed(4)}`}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Status Update Actions */}
                    <div className="flex gap-2 mt-4 pt-3 border-t border-white/10">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onStatusUpdate(job.id, 'completed')}
                        className="flex-1 border-white/20 text-white hover:bg-green-600/20 hover:border-green-500"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Complete
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onStatusUpdate(job.id, 'needs_help')}
                        className="flex-1 border-white/20 text-white hover:bg-orange-600/20 hover:border-orange-500"
                      >
                        <AlertCircle className="h-4 w-4 mr-1" />
                        Need Help
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default LiveStatusBoard;