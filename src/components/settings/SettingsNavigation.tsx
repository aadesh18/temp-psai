
import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { navigationItems } from './navigation/navigationConfig';
import { filterNavigationItems } from './navigation/navigationUtils';
import NavigationHeader from './navigation/NavigationHeader';
import NavigationSearch from './navigation/NavigationSearch';
import NavigationItemComponent from './navigation/NavigationItem';
import NavigationFooter from './navigation/NavigationFooter';

interface SettingsNavigationProps {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

const SettingsNavigation: React.FC<SettingsNavigationProps> = ({ 
  collapsed = false, 
  onToggleCollapse 
}) => {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = filterNavigationItems(navigationItems, user?.role, searchQuery);

  return (
    <div className={`h-full bg-gray-900 border-r border-gray-700 flex flex-col transition-all duration-300 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      {/* Header */}
      <NavigationHeader collapsed={collapsed} onToggleCollapse={onToggleCollapse} />
      
      {!collapsed && (
        <div className="px-4">
          <NavigationSearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        </div>
      )}

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto py-2">
        <nav className="space-y-1 px-2">
          {filteredItems.map((item) => (
            <NavigationItemComponent key={item.id} item={item} collapsed={collapsed} />
          ))}
        </nav>
      </div>

      {/* Footer */}
      <NavigationFooter collapsed={collapsed} />
    </div>
  );
};

export default SettingsNavigation;
