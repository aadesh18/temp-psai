
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem,
  useSidebar
} from '@/components/ui/sidebar';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';
import { NavigationGroup } from './navigationItems';

interface SidebarDropdownGroupProps {
  group: NavigationGroup;
  className?: string;
  activeColorClass?: string;
}

const SidebarDropdownGroup: React.FC<SidebarDropdownGroupProps> = ({ 
  group, 
  className = '', 
  activeColorClass = 'text-blue-600' 
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { state } = useSidebar();
  const isCollapsed = state === 'collapsed';
  const [isOpen, setIsOpen] = useState(false);

  const isActiveRoute = (route: string) => {
    return location.pathname === route || location.pathname.startsWith(route + '/');
  };

  const hasActiveChild = group.items.some(item => isActiveRoute(item.route));

  // Keep dropdown open if it contains the active route
  useEffect(() => {
    if (hasActiveChild) {
      setIsOpen(true);
    }
  }, [hasActiveChild]);

  if (group.items.length === 0) return null;

  return (
    <SidebarGroup className={className}>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton
            className={`
              h-9 rounded-md transition-all duration-150 border-0 w-full
              ${hasActiveChild
                ? `bg-primary/10 text-primary font-medium`
                : 'hover:bg-muted text-foreground hover:text-foreground'
              }
              ${isCollapsed ? 'justify-center px-0' : 'justify-between px-3'}
            `}
            tooltip={isCollapsed ? group.title : undefined}
          >
            <div className="flex items-center min-w-0 flex-1">
              <group.icon className={`${isCollapsed ? 'w-5 h-5' : 'w-4 h-4 mr-3 flex-shrink-0'} ${hasActiveChild ? 'text-primary' : 'text-muted-foreground'}`} />
              {!isCollapsed && (
                <span className="text-sm leading-tight truncate">
                  {group.title}
                </span>
              )}
            </div>
            {!isCollapsed && (
              <ChevronDown className={`w-4 h-4 transition-transform duration-150 flex-shrink-0 ml-2 ${isOpen ? 'rotate-180' : ''} ${hasActiveChild ? 'text-primary' : 'text-muted-foreground'}`} />
            )}
          </SidebarMenuButton>
        </CollapsibleTrigger>
        
        {!isCollapsed && (
          <CollapsibleContent className="ml-2 mt-1 space-y-1">
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.route}>
                    <SidebarMenuButton
                      isActive={isActiveRoute(item.route)}
                      onClick={() => navigate(item.route)}
                      className={`
                        h-8 rounded-md transition-all duration-150 border-0
                        ${isActiveRoute(item.route)
                          ? `bg-primary/10 text-primary font-medium`
                          : 'hover:bg-muted/50 text-foreground hover:text-foreground'
                        }
                        justify-start px-3 text-sm
                      `}
                    >
                      <item.icon className={`w-4 h-4 mr-3 flex-shrink-0 ${isActiveRoute(item.route) ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className="leading-tight truncate">
                        {item.title}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </CollapsibleContent>
        )}
      </Collapsible>
    </SidebarGroup>
  );
};

export default SidebarDropdownGroup;
