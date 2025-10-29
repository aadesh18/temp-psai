
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Building2, AlertTriangle, MessageSquare, Settings, Wrench } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const BottomTabBar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const tabs = [
    {
      id: 'dashboard',
      label: 'Home',
      icon: Home,
      path: '/dashboard',
    },
    {
      id: 'properties',
      label: 'Properties',
      icon: Building2,
      path: '/properties',
    },
    {
      id: 'alerts',
      label: 'Alerts',
      icon: AlertTriangle,
      path: '/alerts',
    },
    {
      id: 'maintenance',
      label: 'Service',
      icon: Wrench,
      path: '/maintenance',
    },
    {
      id: 'communications',
      label: 'Messages',
      icon: MessageSquare,
      path: '/communications',
    },
  ];

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  if (!user) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 md:hidden">
      <div className="grid grid-cols-5 h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab.path);
          
          return (
            <button
              key={tab.id}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center justify-center space-y-1 transition-all duration-200 ${
                active
                  ? 'text-gray-900 bg-gray-50 border-t-2 border-gray-900'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs font-medium truncate px-1">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomTabBar;
