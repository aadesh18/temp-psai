
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building, MessageSquare, Wrench, AlertTriangle, ChevronDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import StatusCard from './StatusCard';

interface StatusCardGridProps {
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
}

const StatusCardGrid: React.FC<StatusCardGridProps> = ({
  statusCounts,
  maintenanceCounts,
  unreadCommunications
}) => {
  const navigate = useNavigate();
  const [isPropertyStatusOpen, setIsPropertyStatusOpen] = useState(true);
  const [isActivityOverviewOpen, setIsActivityOverviewOpen] = useState(true);
  
  const scrollToTenantRequests = () => {
    const tenantRequestsElement = document.getElementById('tenant-requests-hub');
    if (tenantRequestsElement) {
      tenantRequestsElement.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };
  
  const propertyStats = [
    {
      title: 'Ready Properties',
      count: statusCounts.ready,
      status: 'ready' as const,
      icon: <Building className="h-4 w-4" />,
      onClick: () => navigate('/properties?status=ready'),
    },
    {
      title: 'Properties Needing Update',
      count: statusCounts.warning,
      status: 'warning' as const,
      icon: <Building className="h-4 w-4" />,
      onClick: () => navigate('/properties?status=warning'),
    },
    {
      title: 'At-Risk Properties',
      count: statusCounts.danger,
      status: 'danger' as const,
      icon: <Building className="h-4 w-4" />,
      onClick: () => navigate('/properties?status=danger'),
    },
  ];

  const communicationStats = [
    {
      title: 'Unread Messages',
      count: unreadCommunications,
      status: unreadCommunications > 0 ? 'warning' as const : 'ready' as const,
      icon: <MessageSquare className="h-4 w-4" />,
      onClick: () => navigate('/communications'),
    },
    {
      title: 'Scheduled Maintenance',
      count: maintenanceCounts.scheduled,
      status: 'ready' as const,
      icon: <Wrench className="h-4 w-4" />,
      onClick: () => navigate('/maintenance?status=scheduled'),
    },
    {
      title: 'Overdue Tasks',
      count: maintenanceCounts.overdue,
      status: maintenanceCounts.overdue > 0 ? 'danger' as const : 'ready' as const,
      icon: <AlertTriangle className="h-4 w-4" />,
      onClick: () => navigate('/maintenance?status=overdue'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Property Status Section */}
      <Collapsible open={isPropertyStatusOpen} onOpenChange={setIsPropertyStatusOpen}>
        <Card className="overflow-hidden animate-slide-up">
          <CollapsibleTrigger asChild>
            <CardHeader className="flex flex-row items-center justify-between pb-4 cursor-pointer hover:bg-gradient-to-r hover:from-gray-50 dark:hover:from-slate-700/30 hover:to-transparent transition-all duration-300">
              <CardTitle className="text-lg font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
                Property Status
              </CardTitle>
              <ChevronDown className={`h-5 w-5 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${isPropertyStatusOpen ? 'rotate-180' : ''}`} />
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {propertyStats.map((stat, index) => (
                  <StatusCard
                    key={index}
                    title={stat.title}
                    count={stat.count}
                    status={stat.status}
                    icon={stat.icon}
                    onClick={stat.onClick}
                  />
                ))}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Activity Overview Section */}
      <Collapsible open={isActivityOverviewOpen} onOpenChange={setIsActivityOverviewOpen}>
        <Card className="overflow-hidden animate-slide-up" style={{ animationDelay: '150ms' }}>
          <CollapsibleTrigger asChild>
            <CardHeader className="flex flex-row items-center justify-between pb-4 cursor-pointer hover:bg-gradient-to-r hover:from-gray-50 dark:hover:from-slate-700/30 hover:to-transparent transition-all duration-300">
              <CardTitle className="text-lg font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
                Activity Overview
              </CardTitle>
              <ChevronDown className={`h-5 w-5 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${isActivityOverviewOpen ? 'rotate-180' : ''}`} />
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {communicationStats.map((stat, index) => (
                  <StatusCard
                    key={`comm-${index}`}
                    title={stat.title}
                    count={stat.count}
                    status={stat.status}
                    icon={stat.icon}
                    onClick={index === 0 ? () => navigate('/communications') : 
                           index === 1 ? scrollToTenantRequests : 
                           () => navigate('/maintenance?status=overdue')}
                  />
                ))}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>
    </div>
  );
};

export default StatusCardGrid;
