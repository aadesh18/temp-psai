import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wrench } from 'lucide-react';

interface Job {
  id: string;
  property: string;
  unit: string;
  type: string;
  priority: 'urgent' | 'high' | 'medium' | 'normal';
  status: 'in_progress' | 'scheduled' | 'pending';
}

interface RecentJobsCardProps {
  jobs: Job[];
}

const getPriorityBadge = (priority: string) => {
  switch (priority) {
    case 'urgent':
      return <Badge className="bg-red-600 text-white">Urgent</Badge>;
    case 'high':
      return <Badge className="bg-orange-600 text-white">High</Badge>;
    case 'medium':
      return <Badge className="bg-yellow-600 text-white">Medium</Badge>;
    default:
      return <Badge className="bg-blue-600 text-white">Normal</Badge>;
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'in_progress':
      return <Badge className="bg-blue-600 text-white">In Progress</Badge>;
    case 'scheduled':
      return <Badge className="bg-green-600 text-white">Scheduled</Badge>;
    case 'pending':
      return <Badge className="bg-gray-600 text-white">Pending</Badge>;
    default:
      return <Badge className="bg-gray-600 text-white">{status}</Badge>;
  }
};

export const RecentJobsCard: React.FC<RecentJobsCardProps> = ({ jobs }) => {
  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20">
      <CardHeader>
        <CardTitle className="text-white flex items-center">
          <Wrench className="h-5 w-5 mr-2" />
          Recent Jobs
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {jobs.map((job) => (
          <div key={job.id} className="bg-white/5 rounded-lg p-3 border border-white/10">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="font-medium text-white">{job.property}</h4>
                <p className="text-sm text-white/80">{job.unit} • {job.type}</p>
              </div>
              <div className="flex flex-col items-end space-y-1">
                {getPriorityBadge(job.priority)}
                {getStatusBadge(job.status)}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
