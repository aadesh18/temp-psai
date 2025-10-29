import React from 'react';
import { User } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Settings, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface MaintenanceTeamHeaderProps {
  user: User | null;
  currentTime: Date;
  onSettingsClick?: () => void;
}

const MaintenanceTeamHeader: React.FC<MaintenanceTeamHeaderProps> = ({ user, currentTime, onSettingsClick }) => {
  const getRoleBadgeColor = (role?: string) => {
    switch (role) {
      case 'maintenance_director':
        return 'bg-purple-600 text-white';
      case 'maintenance_coordinator':
        return 'bg-blue-600 text-white';
      case 'maintenance_supervisor':
        return 'bg-green-600 text-white';
      case 'maintenance_tech':
        return 'bg-orange-600 text-white';
      default:
        return 'bg-gray-600 text-white';
    }
  };

  const getRoleDisplayName = (role?: string) => {
    switch (role) {
      case 'maintenance_director':
        return 'Director';
      case 'maintenance_coordinator':
        return 'Coordinator';
      case 'maintenance_supervisor':
        return 'Supervisor';
      case 'maintenance_tech':
        return 'Technician';
      default:
        return 'Staff';
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border-b border-white/20 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white/20 rounded-lg">
            <Wrench className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">PropertyShield</h1>
            <p className="text-sm text-white/80">Maintenance Team</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-sm font-medium text-white">{user?.name || 'Team Member'}</p>
            <Badge className={`text-xs ${getRoleBadgeColor(user?.role)}`}>
              {getRoleDisplayName(user?.role)}
            </Badge>
          </div>
          <div className="text-right">
            <p className="text-xs text-white/80">{currentTime.toLocaleTimeString()}</p>
            <p className="text-xs text-white/60">{currentTime.toLocaleDateString()}</p>
          </div>
          <Button
            onClick={onSettingsClick}
            size="sm"
            variant="ghost"
            className="text-white hover:bg-white/10 p-2"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MaintenanceTeamHeader;