import React from 'react';
import { APIEndpoint } from '@/types/api-integration';
import APIEndpointCard from './APIEndpointCard';

interface EndpointsTabProps {
  endpoints: APIEndpoint[];
  onTestEndpoint: (endpointId: string) => void;
}

const EndpointsTab: React.FC<EndpointsTabProps> = ({ endpoints, onTestEndpoint }) => {
  return (
    <div className="space-y-4">
      {endpoints.map(endpoint => (
        <APIEndpointCard
          key={endpoint.id}
          endpoint={endpoint}
          onTest={onTestEndpoint}
        />
      ))}
    </div>
  );
};

export default EndpointsTab;