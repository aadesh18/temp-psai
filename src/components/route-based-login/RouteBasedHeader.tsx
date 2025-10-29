import React from 'react';
import { UserRole } from '@/types/user';
import { AppConfig } from '@/types/route-based-login';

interface RouteBasedHeaderProps {
  appName: string;
  targetRole: UserRole;
  config: AppConfig;
}

const RouteBasedHeader: React.FC<RouteBasedHeaderProps> = ({ appName, targetRole, config }) => {
  const Icon = config.icon;

  return (
    <div className="flex flex-col items-center justify-center mb-6">
      <div className={`flex items-center justify-center ${config.iconBg} w-12 h-12 rounded-full mb-2`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <h1 className={`text-2xl font-bold ${config.titleColor}`}>{appName}</h1>
      <p className="text-sm text-muted-foreground text-center">
        {targetRole === 'maintenance_tech' ? 'Maintenance Team Portal' : 'Field Technician Portal'}
      </p>
    </div>
  );
};

export default RouteBasedHeader;