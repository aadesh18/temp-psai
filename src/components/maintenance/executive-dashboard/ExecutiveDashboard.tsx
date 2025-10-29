
import React from 'react';
import MetricsCards from './MetricsCards';
import OperationalStatusCard from './OperationalStatusCard';
import PriorityActionsCard from './PriorityActionsCard';
import AdditionalSections from './AdditionalSections';

interface ExecutiveDashboardProps {
  performanceMetrics: any;
  workOrders: any[];
  tenantRequests: any[];
  teamMembers: any[];
  vendors: any[];
}

const ExecutiveDashboard: React.FC<ExecutiveDashboardProps> = ({
  performanceMetrics,
  workOrders,
  tenantRequests,
  teamMembers,
  vendors
}) => {
  // Calculate metrics
  const completionRate = 85.2;
  const avgResponseTime = 2.3;
  const costEfficiency = 87;
  const tenantSatisfaction = 94;
  
  const activeWorkOrders = workOrders.filter(wo => ['pending', 'in_progress'].includes(wo.status)).length;
  const pendingRequests = tenantRequests.filter(tr => tr.status === 'pending').length;
  const availableTeam = teamMembers.filter(tm => tm.status === 'available').length;
  const activeVendors = vendors.filter(v => v.status === 'active').length;

  return (
    <div className="space-y-6 pt-12 md:pt-16 lg:pt-20">
      {/* Key Performance Metrics */}
      <MetricsCards 
        completionRate={completionRate}
        avgResponseTime={avgResponseTime}
        costEfficiency={costEfficiency}
        tenantSatisfaction={tenantSatisfaction}
      />

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Operational Status */}
        <OperationalStatusCard 
          activeWorkOrders={activeWorkOrders}
          totalWorkOrders={workOrders.length}
          pendingRequests={pendingRequests}
          totalRequests={tenantRequests.length}
          availableTeam={availableTeam}
          totalTeam={teamMembers.length}
          activeVendors={activeVendors}
          totalVendors={vendors.length}
        />

        {/* Priority Actions */}
        <PriorityActionsCard />
      </div>

      {/* Additional Dashboard Sections */}
      <AdditionalSections />
    </div>
  );
};

export default ExecutiveDashboard;
