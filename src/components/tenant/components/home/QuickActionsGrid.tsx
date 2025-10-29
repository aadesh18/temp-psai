import React from 'react';
import QuickActionCard from './QuickActionCard';
import { Key, DollarSign, Users, Calendar } from 'lucide-react';
import { useTenantMaintenanceRequests } from '@/hooks/useTenantMaintenanceRequests';

interface QuickActionsGridProps {
  onNavigate: (tab: string) => void;
  tenantProfileId: string;
}

const QuickActionsGrid: React.FC<QuickActionsGridProps> = ({ onNavigate, tenantProfileId }) => {
  const { requests } = useTenantMaintenanceRequests(tenantProfileId);
  
  // Count pending requests
  const pendingCount = requests.filter(r => r.status === 'pending' || r.status === 'in_progress').length;
  
  const quickActions = [
    {
      title: 'Building Access',
      icon: Key,
      bgColor: 'bg-gradient-to-br from-purple-400/80 to-pink-400/80',
      onClick: () => onNavigate('directory'),
    },
    {
      title: 'Rent Payment',
      icon: DollarSign,
      bgColor: 'bg-gradient-to-br from-emerald-400/80 to-teal-400/80',
      badge: '$1,250',
      onClick: () => {},
    },
    {
      title: 'Active Requests',
      icon: Users,
      bgColor: 'bg-gradient-to-br from-blue-400/80 to-cyan-400/80',
      badge: pendingCount > 0 ? `${pendingCount}` : undefined,
      onClick: () => onNavigate('requests'),
    },
    {
      title: 'Community',
      icon: Calendar,
      bgColor: 'bg-gradient-to-br from-amber-400/80 to-orange-400/80',
      onClick: () => onNavigate('community'),
    },
  ];
  
  return (
    <div className="grid grid-cols-2 gap-3">
      {quickActions.map((action, index) => (
        <QuickActionCard key={index} {...action} />
      ))}
    </div>
  );
};

export default QuickActionsGrid;
