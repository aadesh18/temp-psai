
import React from 'react';
import MetricCard from './MetricCard';
import { createMetricsConfig } from './metricsConfig';

interface MetricsGridProps {
  statusCounts: {
    ready: number;
    warning: number;
    danger: number;
  };
  maintenanceCounts: {
    scheduled: number;
    inProgress: number;
    overdue: number;
  };
  pendingTenantRequests: number;
  onTenantRequestsClick: (event: React.MouseEvent) => void;
}

const MetricsGrid: React.FC<MetricsGridProps> = ({
  statusCounts,
  maintenanceCounts,
  pendingTenantRequests,
  onTenantRequestsClick
}) => {
  const metrics = createMetricsConfig(
    statusCounts,
    maintenanceCounts,
    pendingTenantRequests,
    onTenantRequestsClick
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <MetricCard
          key={index}
          {...metric}
          index={index}
        />
      ))}
    </div>
  );
};

export default MetricsGrid;
