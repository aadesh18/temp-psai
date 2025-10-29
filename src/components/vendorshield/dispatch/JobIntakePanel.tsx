import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Clock, 
  MapPin, 
  AlertTriangle, 
  Building2,
  Shield,
  User,
  Calendar
} from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface Job {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: string;
  client_type: 'propertyshield' | 'direct_client';
  property_address?: string;
  client_name?: string;
  requested_by?: string;
  created_at: string;
  scheduled_date?: string;
  estimated_duration?: number;
}

interface JobIntakePanelProps {
  jobs: Job[];
  clientContext: 'propertyshield' | 'company';
  loading: boolean;
  onJobSelect: (job: Job) => void;
}

const JobIntakePanel: React.FC<JobIntakePanelProps> = ({
  jobs,
  clientContext,
  loading,
  onJobSelect
}) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getClientIcon = (clientType: string) => {
    return clientType === 'propertyshield' ? Shield : Building2;
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / 60000);
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return date.toLocaleDateString();
  };

  const filteredJobs = jobs.filter(job => {
    if (clientContext === 'propertyshield') {
      return job.client_type === 'propertyshield';
    }
    return job.client_type === 'direct_client';
  });

  if (loading) {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20 h-[600px]">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Job Intake
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="p-4 bg-white/5 rounded-lg">
              <Skeleton className="h-4 w-3/4 mb-2" />
              <Skeleton className="h-3 w-full mb-2" />
              <Skeleton className="h-3 w-1/2" />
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
          <Calendar className="h-5 w-5" />
          Job Intake
          <Badge variant="outline" className="border-white/20 text-white ml-auto">
            {filteredJobs.length} Jobs
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="h-[500px] overflow-y-auto px-6 pb-6">
          {filteredJobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-12 text-center">
              <Calendar className="h-12 w-12 text-white/40 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">No Jobs Available</h3>
              <p className="text-white/60 text-sm">
                {clientContext === 'propertyshield' 
                  ? 'No PropertyShield jobs pending assignment' 
                  : 'No company jobs pending assignment'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredJobs.map((job) => {
                const ClientIcon = getClientIcon(job.client_type);
                
                return (
                  <div
                    key={job.id}
                    className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-all cursor-pointer group"
                    onClick={() => onJobSelect(job)}
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <ClientIcon className={`h-4 w-4 ${
                          job.client_type === 'propertyshield' ? 'text-blue-400' : 'text-red-400'
                        }`} />
                        <div className={`w-2 h-2 rounded-full ${getPriorityColor(job.priority)}`} />
                        <Badge 
                          variant="outline" 
                          className="border-white/20 text-xs"
                        >
                          {job.priority.toUpperCase()}
                        </Badge>
                      </div>
                      <span className="text-white/60 text-xs">
                        {formatTimeAgo(job.created_at)}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h4 className="font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                      {job.title}
                    </h4>
                    <p className="text-white/70 text-sm mb-3 line-clamp-2">
                      {job.description}
                    </p>

                    {/* Details */}
                    <div className="space-y-2">
                      {job.property_address && (
                        <div className="flex items-center gap-2 text-white/60 text-xs">
                          <MapPin className="h-3 w-3" />
                          <span>{job.property_address}</span>
                        </div>
                      )}
                      
                      {job.client_name && (
                        <div className="flex items-center gap-2 text-white/60 text-xs">
                          <Building2 className="h-3 w-3" />
                          <span>{job.client_name}</span>
                        </div>
                      )}
                      
                      {job.requested_by && (
                        <div className="flex items-center gap-2 text-white/60 text-xs">
                          <User className="h-3 w-3" />
                          <span>Requested by {job.requested_by}</span>
                        </div>
                      )}

                      {job.scheduled_date && (
                        <div className="flex items-center gap-2 text-white/60 text-xs">
                          <Clock className="h-3 w-3" />
                          <span>Scheduled: {new Date(job.scheduled_date).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>

                    {/* Status & Action */}
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                      <Badge 
                        variant="outline" 
                        className={`border-white/20 text-xs ${
                          job.status === 'urgent' ? 'text-red-400 border-red-400' :
                          job.status === 'pending' ? 'text-yellow-400 border-yellow-400' :
                          'text-green-400 border-green-400'
                        }`}
                      >
                        {job.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                      
                      {job.estimated_duration && (
                        <span className="text-white/60 text-xs">
                          Est. {job.estimated_duration}h
                        </span>
                      )}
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

export default JobIntakePanel;