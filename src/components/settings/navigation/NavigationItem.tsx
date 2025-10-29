import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate, useLocation } from 'react-router-dom';
import { NavigationItem } from './navigationConfig';

interface NavigationItemProps {
  item: NavigationItem;
  collapsed: boolean;
}

const NavigationItemComponent: React.FC<NavigationItemProps> = ({ item, collapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const IconComponent = item.icon;
  const isActive = location.pathname === item.path;

  return (
    <Button
      variant="ghost"
      onClick={() => navigate(item.path)}
      className={`w-full justify-start h-auto p-3 text-left hover:bg-gray-800 ${
        isActive ? 'bg-gray-800 text-blue-400 border-r-2 border-blue-400' : 'text-gray-300'
      } ${collapsed ? 'px-3' : ''}`}
    >
      <div className="flex items-center gap-3 w-full">
        <IconComponent className={`h-5 w-5 flex-shrink-0 ${
          isActive ? 'text-blue-400' : 'text-gray-400'
        }`} />
        
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="font-medium truncate">{item.label}</span>
              {item.badge && (
                <Badge 
                  variant="secondary" 
                  className="ml-2 text-xs bg-blue-600 text-white"
                >
                  {item.badge}
                </Badge>
              )}
            </div>
            <p className="text-xs text-gray-400 mt-1 line-clamp-2">
              {item.description}
            </p>
          </div>
        )}
      </div>
    </Button>
  );
};

export default NavigationItemComponent;