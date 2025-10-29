import React from 'react';
import { Button } from '@/components/ui/button';
import { Settings as SettingsIcon, ChevronLeft } from 'lucide-react';

interface NavigationHeaderProps {
  collapsed: boolean;
  onToggleCollapse?: () => void;
}

const NavigationHeader: React.FC<NavigationHeaderProps> = ({ 
  collapsed, 
  onToggleCollapse 
}) => {
  return (
    <div className="p-4 border-b border-gray-700">
      <div className="flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <SettingsIcon className="h-5 w-5 text-blue-400" />
            <h2 className="font-semibold text-white">Settings</h2>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleCollapse}
          className="text-white hover:bg-gray-800 h-8 w-8"
        >
          <ChevronLeft className={`h-4 w-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
        </Button>
      </div>
    </div>
  );
};

export default NavigationHeader;