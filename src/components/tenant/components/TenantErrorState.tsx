import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import { AppBranding } from '@/types/tenant';

interface TenantErrorStateProps {
  appBranding: AppBranding;
  onRetry: () => void;
}

const TenantErrorState: React.FC<TenantErrorStateProps> = ({ appBranding, onRetry }) => {
  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4" 
      style={{ background: `linear-gradient(135deg, ${appBranding.primaryColor}20 0%, ${appBranding.secondaryColor}40 100%)` }}
    >
      <Card className="w-full max-w-md">
        <CardContent className="p-6 text-center">
          <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-red-500" />
          <h3 className="text-lg font-semibold mb-2">Welcome to PropertyShield Tenant</h3>
          <p className="text-muted-foreground mb-4">
            To access the tenant app, you'll need to register with your property management company. Please contact your property manager to get set up with access.
          </p>
          <div className="space-y-3">
            <button 
              onClick={onRetry}
              className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
              style={{ backgroundColor: appBranding.primaryColor }}
            >
              Try Again
            </button>
            <p className="text-xs text-muted-foreground">
              Demo Note: The tenant profile hasn't been set up yet for this demo user.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TenantErrorState;