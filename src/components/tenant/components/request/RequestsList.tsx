import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Wrench } from 'lucide-react';
import RequestStatusBadge from './RequestStatusBadge';
import { SkeletonLoader } from '../SkeletonLoader';

interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  created_at: string;
  type: string;
  category: string;
}

interface RequestsListProps {
  requests: MaintenanceRequest[];
  loading: boolean;
}

const RequestsList: React.FC<RequestsListProps> = ({ requests, loading }) => {
  if (loading) {
    return <SkeletonLoader type="request" count={3} />;
  }

  if (requests.length === 0) {
    return null; // Empty state handled by parent component
  }

  return (
    <div className="space-y-3">
      {requests.map((request) => (
        <Card 
          key={request.id} 
          className="cursor-pointer hover:shadow-xl transition-all bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/15"
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-medium text-white">{request.title}</h3>
              <RequestStatusBadge status={request.status} priority={request.priority} />
            </div>
            
            <p className="text-sm text-white/70 mb-2">
              {request.description}
            </p>
            
            <div className="flex items-center justify-between text-xs text-white/60">
              <span className="capitalize">{request.type}</span>
              <span>
                {new Date(request.created_at).toLocaleDateString()}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default RequestsList;