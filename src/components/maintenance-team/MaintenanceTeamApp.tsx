import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { toast } from 'sonner';

// Components
import MaintenanceTeamHeader from './components/MaintenanceTeamHeader';
import MaintenanceTeamNavigationBar from './components/MaintenanceTeamNavigationBar';
import { useMaintenanceTeamState } from './hooks/useMaintenanceTeamState';

// Tab Components
import MaintenanceDashboardTab from './tabs/MaintenanceDashboardTab';
import MaintenanceJobsTab from './tabs/MaintenanceJobsTab';
import MaintenanceInventoryTab from './tabs/MaintenanceInventoryTab';
import MaintenancePropertiesTab from './tabs/MaintenancePropertiesTab';
import MaintenanceTeamTab from './tabs/MaintenanceTeamTab';
import MaintenanceSettingsTab from './tabs/MaintenanceSettingsTab';

interface MaintenanceTeamAppProps {
  user: any;
}

const MaintenanceTeamApp: React.FC<MaintenanceTeamAppProps> = ({ user }) => {
  const isMobile = useIsMobile();
  
  const { 
    activeTab, 
    setActiveTab,
    currentTime
  } = useMaintenanceTeamState();

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <MaintenanceDashboardTab user={user} />;
      case 'jobs':
        return <MaintenanceJobsTab user={user} />;
      case 'inventory':
        return <MaintenanceInventoryTab user={user} />;
      case 'properties':
        return <MaintenancePropertiesTab user={user} />;
      case 'team':
        return <MaintenanceTeamTab user={user} />;
      case 'settings':
        return <MaintenanceSettingsTab user={user} />;
      default:
        return <MaintenanceDashboardTab user={user} />;
    }
  };

  if (!isMobile) {
    return (
      <div className="max-w-md mx-auto">
        <Card>
          <CardContent className="p-6 text-center">
            <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-yellow-500" />
            <h3 className="text-lg font-semibold mb-2">Mobile Device Required</h3>
            <p className="text-muted-foreground">
              The Maintenance Team app is designed for mobile devices. Please access this from your phone or tablet.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-red-600 via-black to-red-900">
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_50%)]"></div>
      
      <div className="relative z-10 flex flex-col h-full">
        <MaintenanceTeamHeader 
          user={user}
          currentTime={currentTime}
        />

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-4 pb-20">
          {renderTabContent()}
        </div>

        <MaintenanceTeamNavigationBar 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          userRole={user?.role}
        />
      </div>
    </div>
  );
};

export default MaintenanceTeamApp;