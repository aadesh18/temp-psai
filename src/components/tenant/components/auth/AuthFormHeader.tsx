import React from 'react';
import { CardHeader, CardTitle } from '@/components/ui/card';
import { Building, Smartphone } from 'lucide-react';
import { AppBranding } from '@/types/tenant';

interface AuthFormHeaderProps {
  branding: AppBranding;
  isLogin: boolean;
}

const AuthFormHeader: React.FC<AuthFormHeaderProps> = ({ branding, isLogin }) => {
  return (
    <CardHeader className="text-center space-y-4">
      {branding.logoUrl ? (
        <img 
          src={branding.logoUrl} 
          alt={branding.appName}
          className="h-12 mx-auto"
        />
      ) : (
        <div className="flex items-center justify-center space-x-2">
          <Building className="h-8 w-8" style={{ color: branding.primaryColor }} />
          <Smartphone className="h-6 w-6" style={{ color: branding.secondaryColor }} />
        </div>
      )}
      <CardTitle 
        className="text-2xl font-bold"
        style={{ color: branding.primaryColor }}
      >
        {branding.appName}
      </CardTitle>
      <p className="text-muted-foreground">
        {isLogin ? 'Welcome back!' : 'Join your community'}
      </p>
    </CardHeader>
  );
};

export default AuthFormHeader;