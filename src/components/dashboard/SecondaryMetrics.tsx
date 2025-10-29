
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle, Users, CheckCircle, Truck } from 'lucide-react';

interface SecondaryMetricsProps {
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
  onTenantRequestsClick?: () => void;
}

const SecondaryMetrics: React.FC<SecondaryMetricsProps> = ({
  statusCounts,
  maintenanceCounts,
  unreadCommunications,
  onTenantRequestsClick
}) => {
  const metrics = [
    {
      title: 'Active Alerts',
      value: statusCounts.danger,
      icon: AlertTriangle,
      color: 'from-red-500 to-red-600',
      bgColor: 'from-red-50 to-red-100',
      textColor: 'text-red-600'
    },
    {
      title: 'Tenant Requests',
      value: maintenanceCounts.inProgress,
      icon: Users,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'from-orange-50 to-orange-100',
      textColor: 'text-orange-600',
      onClick: onTenantRequestsClick
    },
    {
      title: 'Completed Tasks',
      value: `${maintenanceCounts.scheduled}/${maintenanceCounts.scheduled + maintenanceCounts.inProgress}`,
      icon: CheckCircle,
      color: 'from-green-500 to-green-600',
      bgColor: 'from-green-50 to-green-100',
      textColor: 'text-green-600'
    },
    {
      title: 'Vendor Updates',
      value: unreadCommunications,
      icon: Truck,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'from-blue-50 to-blue-100',
      textColor: 'text-blue-600'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {metrics.map((metric, index) => {
        const IconComponent = metric.icon;
        return (
          <Card 
            key={index}
            className={`
              bg-gradient-to-br ${metric.bgColor} border-0 shadow-sm hover:shadow-md
              transition-all duration-200
              ${metric.onClick ? 'cursor-pointer' : ''}
            `}
            onClick={metric.onClick}
          >
            <CardContent className="p-4">
              <div className="flex flex-col items-center text-center space-y-2">
                <div className={`w-8 h-8 bg-gradient-to-br ${metric.color} rounded-lg flex items-center justify-center shadow-sm`}>
                  <IconComponent className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className={`text-lg font-bold ${metric.textColor}`}>
                    {metric.value}
                  </div>
                  <p className="text-xs text-gray-600 font-medium">{metric.title}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default SecondaryMetrics;
