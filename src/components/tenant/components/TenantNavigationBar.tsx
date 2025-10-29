import React from 'react';
import { Button } from '@/components/ui/button';
import {
  MessageSquare,
  Bot,
  Home,
  Settings,
  Wrench
} from 'lucide-react';

type TabType = 'home' | 'messages' | 'community' | 'ai-assistant' | 'directory' | 'settings' | 'requests' | 'communication' | 'tracking' | 'amenities' | 'profile';

interface AppBranding {
  appName: string;
  primaryColor: string;
  secondaryColor: string;
}

interface TenantNavigationBarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  isFeatureEnabled: (feature: string) => boolean;
  appBranding: AppBranding;
}

const TenantNavigationBar: React.FC<TenantNavigationBarProps> = ({
  activeTab,
  onTabChange,
  isFeatureEnabled,
  appBranding
}) => {
  const navigationItems = [
    {
      id: 'home' as TabType,
      label: 'Home',
      icon: Home,
      enabled: true
    },
    {
      id: 'messages' as TabType,
      label: 'Messages',
      icon: MessageSquare,
      enabled: true
    },
    {
      id: 'ai-assistant' as TabType,
      label: 'AI Assistant',
      icon: Bot,
      enabled: true,
      isCenter: true
    },
    {
      id: 'requests' as TabType,
      label: 'Request',
      icon: Wrench,
      enabled: true
    },
    {
      id: 'directory' as TabType,
      label: 'Directory',
      icon: Settings,
      enabled: true
    }
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg z-50"
    >
      <div className="flex justify-around items-end py-2 px-2">
        {navigationItems
          .filter(item => item.enabled)
          .map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const isCenter = item.isCenter;

            return (
              <Button
                key={item.id}
                variant="ghost"
                size="sm"
                onClick={() => onTabChange(item.id)}
                className={`flex flex-col items-center space-y-1 flex-1 h-auto transition-all duration-300 ${
                  isCenter
                    ? `py-3 ${isActive ? 'text-primary scale-110' : 'text-muted-foreground scale-105'}`
                    : `py-2 ${isActive ? 'text-primary font-semibold' : 'text-muted-foreground'}`
                } hover:bg-muted hover:text-foreground`}
              >
                <Icon className={isCenter ? 'h-7 w-7' : 'h-5 w-5'} />
                <span className={`font-medium ${isCenter ? 'text-xs' : 'text-[10px]'}`}>
                  {item.label}
                </span>
              </Button>
            );
          })}
      </div>
    </nav>
  );
};

export default TenantNavigationBar;