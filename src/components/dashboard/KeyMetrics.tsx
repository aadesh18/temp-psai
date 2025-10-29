
import React from 'react';
import MetricsHeader from './metrics/MetricsHeader';
import MetricsGrid from './metrics/MetricsGrid';

interface KeyMetricsProps {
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
  unreadCommunications: number;
  pendingTenantRequests: number;
  onTenantRequestsClick: () => void;
}

const KeyMetrics: React.FC<KeyMetricsProps> = ({
  statusCounts,
  maintenanceCounts,
  pendingTenantRequests,
  onTenantRequestsClick
}) => {
  const handleTenantRequestsClick = (event: React.MouseEvent) => {
    onTenantRequestsClick();
  };

  return (
    <div className="space-y-3">
      <MetricsHeader />
      <MetricsGrid 
        statusCounts={statusCounts}
        maintenanceCounts={maintenanceCounts}
        pendingTenantRequests={pendingTenantRequests}
        onTenantRequestsClick={handleTenantRequestsClick}
      />
    </div>
  );
};

export default KeyMetrics;
