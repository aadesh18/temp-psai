
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PropertyStatus } from '@/types';

interface StatusCardProps {
  title: string;
  count: number;
  status: PropertyStatus;
  icon: React.ReactNode;
  onClick?: () => void;
}

const StatusCard: React.FC<StatusCardProps> = ({ title, count, status, icon, onClick }) => {
  const statusColors = {
    ready: 'bg-gradient-to-br from-green-500/10 to-emerald-500/10 dark:from-green-500/20 dark:to-emerald-500/20 text-green-600 dark:text-green-400 border-green-200/50 dark:border-green-700/50',
    warning: 'bg-gradient-to-br from-yellow-500/10 to-amber-500/10 dark:from-yellow-500/20 dark:to-amber-500/20 text-yellow-600 dark:text-yellow-400 border-yellow-200/50 dark:border-yellow-700/50',
    danger: 'bg-gradient-to-br from-red-500/10 to-rose-500/10 dark:from-red-500/20 dark:to-rose-500/20 text-red-600 dark:text-red-400 border-red-200/50 dark:border-red-700/50',
  };
  
  const statusGradients = {
    ready: 'from-green-500 to-emerald-500 dark:from-green-600 dark:to-emerald-600',
    warning: 'from-yellow-500 to-amber-500 dark:from-yellow-600 dark:to-amber-600',
    danger: 'from-red-500 to-rose-500 dark:from-red-600 dark:to-rose-600',
  };
  
  return (
    <Card 
      className="cursor-pointer group relative overflow-hidden"
      onClick={onClick}
    >
      {/* Subtle gradient background on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${statusGradients[status]} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
      
      <CardHeader className="flex flex-row items-center justify-between pb-3 relative">
        <CardTitle className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors">
          {title}
        </CardTitle>
        <div className={`p-2.5 rounded-xl border backdrop-blur-sm ${statusColors[status]} transition-all duration-300 group-hover:scale-110`}>
          {icon}
        </div>
      </CardHeader>
      <CardContent className="relative">
        <div className="text-3xl font-bold text-gray-900 dark:text-gray-100 group-hover:scale-105 transition-transform">
          {count}
        </div>
        <div className="flex items-center mt-2 text-xs">
          <div className={`status-indicator status-${status} mr-1.5 animate-pulse`}></div>
          <span className="capitalize text-gray-600 dark:text-gray-400 font-medium">{status}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatusCard;
