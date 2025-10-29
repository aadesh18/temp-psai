import React from 'react';
import { ClipboardList, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import MaintenanceMetricCard from '../../components/MaintenanceMetricCard';

interface DashboardMetricsGridProps {
  dashboardData: {
    assignedJobs: number;
    urgentJobs: number;
    completedToday: number;
    pendingApprovals: number;
  };
  onNavigate: (path: string) => void;
}

export const DashboardMetricsGrid: React.FC<DashboardMetricsGridProps> = ({
  dashboardData,
  onNavigate
}) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <MaintenanceMetricCard
        title="Assigned Jobs"
        value={dashboardData.assignedJobs}
        icon={ClipboardList}
        gradient="from-blue-600 to-blue-700"
        onClick={() => onNavigate('/work-orders')}
        delay={0}
      />
      <MaintenanceMetricCard
        title="Urgent Jobs"
        value={dashboardData.urgentJobs}
        icon={AlertTriangle}
        gradient="from-red-600 to-red-700"
        onClick={() => onNavigate('/work-orders')}
        delay={150}
      />
      <MaintenanceMetricCard
        title="Completed Today"
        value={dashboardData.completedToday}
        icon={CheckCircle}
        gradient="from-green-600 to-green-700"
        onClick={() => onNavigate('/work-orders')}
        delay={300}
      />
      <MaintenanceMetricCard
        title="Pending Approvals"
        value={dashboardData.pendingApprovals}
        icon={Clock}
        gradient="from-yellow-600 to-yellow-700"
        onClick={() => onNavigate('/work-orders')}
        delay={450}
      />
    </div>
  );
};
