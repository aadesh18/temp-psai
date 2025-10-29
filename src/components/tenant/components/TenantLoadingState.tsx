import React from 'react';
import { AppBranding } from '@/types/tenant';

interface TenantLoadingStateProps {
  appBranding: AppBranding;
}

const TenantLoadingState: React.FC<TenantLoadingStateProps> = ({ appBranding }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-background">
      <div className="text-center space-y-6">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 bg-primary rounded-full animate-pulse"></div>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-foreground text-lg font-semibold">Loading Your Property Portal</p>
          <p className="text-muted-foreground text-sm">Please wait...</p>
        </div>
      </div>
    </div>
  );
};

export default TenantLoadingState;