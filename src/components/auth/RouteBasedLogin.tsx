import React from 'react';
import { RouteBasedLoginProps } from '@/types/route-based-login';
import { useRouteBasedLogin } from '@/hooks/useRouteBasedLogin';
import BackButton from '@/components/route-based-login/BackButton';
import RouteBasedHeader from '@/components/route-based-login/RouteBasedHeader';
import RouteBasedLoginForm from '@/components/route-based-login/RouteBasedLoginForm';
import DemoCredentialsCard from '@/components/route-based-login/DemoCredentialsCard';

const RouteBasedLogin: React.FC<RouteBasedLoginProps> = ({ targetRole, appName }) => {
  const { isLoading, handleLogin, handleBackToMain, config } = useRouteBasedLogin(targetRole, appName);

  return (
    <div className={`min-h-screen flex items-center justify-center ${config.bgClass} p-4`}>
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <BackButton onBack={handleBackToMain} />
        <RouteBasedHeader appName={appName} targetRole={targetRole} config={config} />
        <RouteBasedLoginForm onLogin={handleLogin} isLoading={isLoading} config={config} />
        <DemoCredentialsCard config={config} />
      </div>
    </div>
  );
};

export default RouteBasedLogin;