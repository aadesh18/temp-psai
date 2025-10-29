
import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SettingsNavigation from './SettingsNavigation';
import SettingsHeader from './SettingsHeader';
import { useAuth } from '@/context/AuthContext';

const SettingsLayout: React.FC = () => {
  const [isNavigationCollapsed, setIsNavigationCollapsed] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  const handleToggleNavigation = () => {
    setIsNavigationCollapsed(!isNavigationCollapsed);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="flex h-screen">
        {/* Navigation Sidebar */}
        <SettingsNavigation
          collapsed={isNavigationCollapsed}
          onToggleCollapse={handleToggleNavigation}
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <SettingsHeader />
          
          {/* Settings Content */}
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-4xl mx-auto">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default SettingsLayout;
