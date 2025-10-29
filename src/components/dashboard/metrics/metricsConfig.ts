
import { Shield, Building, Sparkles, Users } from 'lucide-react';

export const createMetricsConfig = (
  statusCounts: { ready: number; warning: number; danger: number },
  maintenanceCounts: { scheduled: number; inProgress: number; overdue: number },
  pendingTenantRequests: number,
  onTenantRequestsClick: (event: React.MouseEvent) => void
) => {
  const totalProperties = statusCounts.ready + statusCounts.warning + statusCounts.danger;
  const readyPercentage = totalProperties > 0 ? (statusCounts.ready / totalProperties) * 100 : 0;
  const maintenanceEfficiency = 85;
  const claimReadinessScore = 847;

  const handleTenantRequestsClick = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    console.log('Tenant Requests metric card clicked');
    onTenantRequestsClick(event);
  };

  return [
    {
      title: 'Claim-Readiness Score™',
      value: claimReadinessScore,
      format: 'score' as const,
      icon: Shield,
      color: '#E62727',
      gradient: 'from-red-500 to-red-600',
      bgGradient: 'from-red-900/50 to-red-800/50',
      trend: '+38 points this month',
      description: 'AI-powered insurance preparedness',
      scale: '300-900'
    },
    {
      title: 'Properties Ready',
      value: Math.round(readyPercentage),
      format: 'percentage' as const,
      icon: Building,
      color: '#10b981',
      gradient: 'from-green-500 to-emerald-600',
      bgGradient: 'from-green-900/50 to-emerald-900/50',
      trend: '+5% this month',
      description: 'Emergency readiness status'
    },
    {
      title: 'Maintenance Efficiency',
      value: maintenanceEfficiency,
      format: 'percentage' as const,
      icon: Sparkles,
      color: '#f59e0b',
      gradient: 'from-orange-500 to-amber-600',
      bgGradient: 'from-orange-900/50 to-amber-900/50',
      trend: '+2% this week',
      description: 'Work order completion rate'
    },
    {
      title: 'Tenant Requests',
      value: pendingTenantRequests,
      format: 'count' as const,
      icon: Users,
      color: '#E62727',
      gradient: 'from-[#E62727] via-[#d01f1f] to-[#c71f1f]',
      bgGradient: 'from-[#E62727]/50 to-[#c71f1f]/50',
      trend: '+2 this week',
      description: 'Pending maintenance requests',
      onClick: handleTenantRequestsClick
    }
  ];
};
