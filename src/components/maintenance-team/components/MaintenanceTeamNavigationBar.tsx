import React from 'react';
import { 
  Home, 
  ClipboardList, 
  Package, 
  Building, 
  Users, 
  Settings 
} from 'lucide-react';
import { MaintenanceTabType } from '../hooks/useMaintenanceTeamState';
import { UserRole } from '@/types';

interface MaintenanceTeamNavigationBarProps {
  activeTab: MaintenanceTabType;
  onTabChange: (tab: MaintenanceTabType) => void;
  userRole?: UserRole;
}

const MaintenanceTeamNavigationBar: React.FC<MaintenanceTeamNavigationBarProps> = ({
  activeTab,
  onTabChange,
  userRole
}) => {
  const isActiveTab = (tab: MaintenanceTabType) => activeTab === tab;

  // Determine which tabs to show based on user role
  const getVisibleTabs = () => {
    const baseTabs = [
      { id: 'dashboard' as MaintenanceTabType, icon: Home, label: 'Dashboard' },
      { id: 'jobs' as MaintenanceTabType, icon: ClipboardList, label: 'Jobs' },
      { id: 'inventory' as MaintenanceTabType, icon: Package, label: 'Inventory' },
      { id: 'properties' as MaintenanceTabType, icon: Building, label: 'Properties' }
    ];

    // Only supervisors and above can see team tab
    if (userRole && ['maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director'].includes(userRole)) {
      baseTabs.push({ id: 'team' as MaintenanceTabType, icon: Users, label: 'Team' });
    }

    return baseTabs;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/20">
      <div className="flex justify-around items-center py-2">
        {getVisibleTabs().map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center p-2 rounded-lg transition-all duration-200 ${
              isActiveTab(tab.id)
                ? 'bg-white/20 text-white'
                : 'text-white/60 hover:text-white/80 hover:bg-white/10'
            }`}
          >
            <tab.icon className="h-5 w-5 mb-1" />
            <span className="text-xs font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MaintenanceTeamNavigationBar;