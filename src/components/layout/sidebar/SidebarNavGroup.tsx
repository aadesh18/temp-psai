
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem,
  useSidebar
} from '@/components/ui/sidebar';
import { NavigationItem } from './navigationItems';

interface SidebarNavGroupProps {
  title: string;
  items: NavigationItem[];
  className?: string;
  activeColorClass?: string;
}

const SidebarNavGroup: React.FC<SidebarNavGroupProps> = ({ 
  title, 
  items, 
  className = '', 
  activeColorClass = 'text-blue-600' 
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { state } = useSidebar();
  const isCollapsed = state === 'collapsed';

  const isActiveRoute = (route: string) => {
    return location.pathname === route || location.pathname.startsWith(route + '/');
  };

  if (items.length === 0) return null;

  return (
    <SidebarGroup className={className}>
      <SidebarGroupLabel className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3 px-3">
        {!isCollapsed ? title : ''}
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu className="space-y-1">
          {items.map((item) => (
            <SidebarMenuItem key={item.route}>
              <SidebarMenuButton
                isActive={isActiveRoute(item.route)}
                onClick={() => navigate(item.route)}
                tooltip={isCollapsed ? item.title : undefined}
                className={`
                  h-9 rounded-md transition-all duration-150 border-0
                  ${isActiveRoute(item.route)
                    ? `bg-primary/10 text-primary font-medium`
                    : 'hover:bg-muted text-foreground hover:text-foreground'
                  }
                  ${isCollapsed ? 'justify-center px-0' : 'justify-start px-3'}
                `}
              >
                <item.icon className={`${isCollapsed ? 'w-5 h-5' : 'w-4 h-4 mr-3 flex-shrink-0'} ${isActiveRoute(item.route) ? 'text-primary' : 'text-muted-foreground'}`} />
                {!isCollapsed && (
                  <span className="text-sm leading-tight truncate max-w-full">
                    {item.title}
                  </span>
                )}
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
};

export default SidebarNavGroup;
