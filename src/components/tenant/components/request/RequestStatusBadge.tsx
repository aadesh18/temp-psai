import React from 'react';
import { Badge } from '@/components/ui/badge';
import { getStatusColor, getStatusIcon, getPriorityColor } from '../../utils/requestHelpers';

interface RequestStatusBadgeProps {
  status: string;
  priority: string;
}

const RequestStatusBadge: React.FC<RequestStatusBadgeProps> = ({ status, priority }) => {
  const StatusIcon = getStatusIcon(status);

  return (
    <div className="flex items-center gap-2">
      <Badge className={getPriorityColor(priority)}>
        {priority}
      </Badge>
      <Badge className={getStatusColor(status)}>
        <StatusIcon className="h-3 w-3 mr-1" />
        {status.replace('_', ' ')}
      </Badge>
    </div>
  );
};

export default RequestStatusBadge;