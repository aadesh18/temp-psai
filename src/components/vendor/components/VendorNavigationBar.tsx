import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  Home,
  CheckSquare,
  MessageSquare,
  Users,
  Settings,
  Calendar,
  Smartphone
} from 'lucide-react';

type TabType = 'dashboard' | 'jobs' | 'messages' | 'directory' | 'settings' | 'schedule';

interface VendorNavigationBarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const VendorNavigationBar: React.FC<VendorNavigationBarProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/30 backdrop-blur-sm border-t border-white/20 z-[60] pb-safe">
      <div className="flex justify-around items-center gap-1 p-2 pb-4">
        <Button
          variant={activeTab === 'dashboard' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onTabChange('dashboard')}
          className={`flex flex-col h-14 gap-1 ${
            activeTab === 'dashboard' 
              ? 'bg-red-600 text-white hover:bg-red-700' 
              : 'text-white hover:bg-white/10'
          }`}
        >
          <Home className="h-5 w-5" />
          <span className="text-xs">Dashboard</span>
        </Button>
        <Button
          variant={activeTab === 'jobs' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onTabChange('jobs')}
          className={`flex flex-col h-14 gap-1 ${
            activeTab === 'jobs' 
              ? 'bg-red-600 text-white hover:bg-red-700' 
              : 'text-white hover:bg-white/10'
          }`}
        >
          <CheckSquare className="h-5 w-5" />
          <span className="text-xs">Jobs</span>
        </Button>
        <Button
          variant={activeTab === 'schedule' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onTabChange('schedule')}
          className={`flex flex-col h-14 gap-1 ${
            activeTab === 'schedule' 
              ? 'bg-red-600 text-white hover:bg-red-700' 
              : 'text-white hover:bg-white/10'
          }`}
        >
          <Calendar className="h-5 w-5" />
          <span className="text-xs">Schedule</span>
        </Button>
        <Button
          variant={activeTab === 'messages' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onTabChange('messages')}
          className={`flex flex-col h-14 gap-1 ${
            activeTab === 'messages' 
              ? 'bg-red-600 text-white hover:bg-red-700' 
              : 'text-white hover:bg-white/10'
          }`}
        >
          <MessageSquare className="h-5 w-5" />
          <span className="text-xs">Messages</span>
        </Button>
        <Button
          variant={activeTab === 'directory' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => onTabChange('directory')}
          className={`flex flex-col h-14 gap-1 ${
            activeTab === 'directory' 
              ? 'bg-red-600 text-white hover:bg-red-700' 
              : 'text-white hover:bg-white/10'
          }`}
        >
          <Users className="h-5 w-5" />
          <span className="text-xs">Directory</span>
        </Button>
      </div>
    </div>
  );
};

export default VendorNavigationBar;