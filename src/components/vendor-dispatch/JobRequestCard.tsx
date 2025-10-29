import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import { JobRequest } from '@/types/vendor-dispatch';
import { getPriorityColor } from '@/utils/vendor-dispatch-utils';

interface JobRequestCardProps {
  jobRequest: JobRequest;
}

const JobRequestCard: React.FC<JobRequestCardProps> = ({ jobRequest }) => {
  return (
    <Card className={getPriorityColor(jobRequest.priority)}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-orange-900">
          <AlertTriangle className="h-5 w-5" />
          Active Job Request
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="font-semibold text-orange-900">{jobRequest.type}</div>
          <div className="text-sm text-orange-700">
            Priority: {jobRequest.priority.toUpperCase()} • Location: {jobRequest.location} • Requested: {jobRequest.requestedAt}
          </div>
          <div className="text-sm text-orange-700">
            Affecting {jobRequest.affectedUnits} units • Estimated tenant impact: {jobRequest.estimatedImpact.toUpperCase()}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default JobRequestCard;