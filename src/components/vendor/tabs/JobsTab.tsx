import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  MapPin, 
  Calendar,
  Phone
} from 'lucide-react';
import { handleNavigate, handleCall } from '@/components/field-tech/utils/navigation';

interface JobsTabProps {
  todayJobs: any[];
  completedJobs: any[];
  onStartJob: (jobId: string) => void;
  onStartJobWorkflow: (job: any) => void;
  onReviewJob: (job: any) => void;
}

const JobsTab: React.FC<JobsTabProps> = ({ todayJobs, completedJobs, onStartJob, onStartJobWorkflow, onReviewJob }) => {
  console.log('[JobsTab] 🎨 Rendering with:', {
    todayJobsCount: todayJobs.length,
    completedJobsCount: completedJobs.length,
    todayJobs,
    completedJobs
  });

  const activeJobs = todayJobs.filter(job => job.status !== 'completed');
  const allCompletedJobs = [...todayJobs.filter(job => job.status === 'completed'), ...completedJobs];

  console.log('[JobsTab] 🔍 Filtered jobs:', {
    activeJobsCount: activeJobs.length,
    allCompletedJobsCount: allCompletedJobs.length,
    activeJobs,
    allCompletedJobs
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-4">
      {/* Active Jobs Header */}
      <div className="flex items-center justify-between bg-white/20 backdrop-blur-sm rounded-lg p-4 mb-2">
        <h2 className="text-xl font-bold text-gray-900">Active Jobs</h2>
        <Badge variant="secondary" className="bg-gray-900 text-white">
          {activeJobs.length} jobs
        </Badge>
      </div>

      {/* Active Jobs List */}
      <div className="space-y-3">
        {activeJobs.map((job) => (
          <Card key={job.id} className={job.priority === 'urgent' ? "bg-red-500 backdrop-blur-sm border-red-600 text-black shadow-lg" : "bg-black/90 backdrop-blur-sm border-white/20 text-white"}>
            <CardContent className="p-4">
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge className={getPriorityColor(job.priority)} />
                    <span className={`font-medium ${job.priority === 'urgent' ? 'text-black font-bold' : 'text-white'}`}>{job.title}</span>
                  </div>
                  <Badge className={getStatusColor(job.status)}>
                    {job.status.replace('_', ' ')}
                  </Badge>
                </div>
                
                {/* Work Order Number */}
                <p className={`text-sm ${job.priority === 'urgent' ? 'text-black/80 font-medium' : 'text-white/70'}`}>#{job.workOrderNumber}</p>
                
                {/* Location and Time */}
                <div className={`space-y-1 text-sm ${job.priority === 'urgent' ? 'text-black/80' : 'text-white/70'}`}>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>{job.propertyAddress}</span>
                    {job.unitNumber && <span>• Unit {job.unitNumber}</span>}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{new Date(job.scheduledDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <span>• Est. {job.estimatedHours || 2}h</span>
                  </div>
                </div>

                {/* Description */}
                {job.description && (
                  <p className={`text-sm line-clamp-2 ${job.priority === 'urgent' ? 'text-black/90 font-medium' : 'text-white/80'}`}>{job.description}</p>
                )}

                {/* Actions - Always show 2 buttons */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {job.status === 'pending' && (
                    <>
                      <Button 
                        size="sm" 
                        onClick={() => onStartJobWorkflow(job)}
                        className={job.priority === 'urgent' ? "bg-black hover:bg-gray-800 text-white font-bold border-2 border-black" : "bg-red-600 hover:bg-red-700 text-white"}
                      >
                        Accept Job
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleCall(job.tenantPhone)}
                        className={job.priority === 'urgent' ? "text-black border-black hover:bg-black/10 font-medium" : "text-black border-white bg-white hover:bg-gray-100"}
                      >
                        <Phone className="h-4 w-4" />
                      </Button>
                    </>
                  )}

                  {job.status === 'in_progress' && (
                    <>
                      <Button 
                        size="sm" 
                        className={job.priority === 'urgent' ? "bg-black hover:bg-gray-800 text-white font-bold" : "bg-blue-600 hover:bg-blue-700 text-white"}
                      >
                        Details
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleCall(job.tenantPhone)}
                        className={job.priority === 'urgent' ? "text-black border-black hover:bg-black/10" : "text-black border-white bg-white hover:bg-gray-100"}
                      >
                        <Phone className="h-4 w-4" />
                      </Button>
                    </>
                  )}

                  {job.status === 'completed' && (
                    <>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className={job.priority === 'urgent' ? "text-black border-black hover:bg-black/10" : "text-black border-white bg-white hover:bg-gray-100"}
                        onClick={() => onReviewJob(job)}
                      >
                        Review
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleCall(job.tenantPhone)}
                        className={job.priority === 'urgent' ? "text-black border-black hover:bg-black/10" : "text-black border-white bg-white hover:bg-gray-100"}
                      >
                        <Phone className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {activeJobs.length === 0 && (
          <Card className="bg-black/90 backdrop-blur-sm border-white/20 text-white">
            <CardContent className="p-8 text-center">
              <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p className="text-white/70">No active jobs for today</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Completed Jobs Section */}
      {allCompletedJobs.length > 0 && (
        <>
          <div className="flex items-center justify-between bg-green-50 backdrop-blur-sm rounded-lg p-4 mb-2 mt-6">
            <h2 className="text-xl font-bold text-green-800">Completed Jobs</h2>
            <Badge variant="secondary" className="bg-green-600 text-white">
              {allCompletedJobs.length} completed
            </Badge>
          </div>

          <div className="space-y-3">
            {allCompletedJobs.map((job) => (
               <Card key={job.id} className="bg-green-50/95 backdrop-blur-sm border-green-200">
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-500" />
                         <span className="font-medium text-green-800">{job.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-100 text-green-800">
                          ✓ Completed
                        </Badge>
                      </div>
                    </div>
                    
                    {/* Work Order Number */}
                    <p className="text-sm text-green-600">#{job.workOrderNumber || job.id}</p>
                    
                    {/* Location and Completion Time */}
                     <div className="space-y-1 text-sm text-green-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        <span>{job.propertyAddress || 'Property Address'}</span>
                        {job.unitNumber && <span>• Unit {job.unitNumber}</span>}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>Completed: {new Date(job.completedAt || new Date()).toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Description */}
                    {job.description && (
                       <p className="text-sm text-green-700 line-clamp-2">{job.description}</p>
                    )}

                    {/* Completed Job Actions */}
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                         className="text-green-600 border-green-600 hover:bg-green-50"
                        onClick={() => onReviewJob(job)}
                      >
                        Review
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                         className="text-green-600 border-green-600 hover:bg-green-50"
                        onClick={() => handleCall(job.tenantPhone)}
                      >
                        <Phone className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default JobsTab;