
import React from 'react';
import { SidebarContent } from '@/components/ui/sidebar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { UserRole } from '@/types';
import SidebarNavGroup from './SidebarNavGroup';
import SidebarDropdownGroup from './SidebarDropdownGroup';
import { standaloneItems, lossControlItem, navigationGroups, adminItems } from './navigationItems';

interface SidebarNavigationProps {
  userRole: UserRole;
}

const SidebarNavigation: React.FC<SidebarNavigationProps> = ({ userRole }) => {
  // Filter standalone items by role
  const filteredStandaloneItems = standaloneItems.filter(item => item.roles.includes(userRole));
  
  // Filter loss control item by role
  const filteredLossControlItems = lossControlItem.filter(item => item.roles.includes(userRole));
  
  // Filter navigation groups by role and their items
  const filteredNavigationGroups = navigationGroups
    .map(group => ({
      ...group,
      items: group.items.filter(item => item.roles.includes(userRole))
    }))
    .filter(group => group.roles.includes(userRole) && group.items.length > 0);
  
  // Filter admin items by role
  const filteredAdminItems = adminItems.filter(item => item.roles.includes(userRole));

  console.log('Current user role:', userRole);
  console.log('Filtered navigation groups:', filteredNavigationGroups);

  return (
      <SidebarContent 
        className="px-3 py-4 bg-sidebar" 
        style={{ backgroundColor: 'hsl(var(--sidebar-background))' }}
      >
      <ScrollArea className="h-full -webkit-overflow-scrolling-touch overscroll-contain">
        <div className="pb-8 space-y-2">
          {/* Phase 1 Implementation Label */}
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2">
            Phase 1 Implementation
          </div>

          {/* Standalone items */}
          {filteredStandaloneItems.length > 0 && (
            <div>
              <SidebarNavGroup
                title="Main"
                items={filteredStandaloneItems}
                activeColorClass="text-foreground"
              />
            </div>
          )}

          {/* Maintenance Ops group */}
          {filteredNavigationGroups.length > 0 && (
            <div>
              <SidebarDropdownGroup
                key={filteredNavigationGroups[0].title}
                group={filteredNavigationGroups[0]}
                activeColorClass="text-foreground"
              />
            </div>
          )}

          {/* Communication Hub group */}
          {filteredNavigationGroups.length > 1 && (
            <div>
              <SidebarDropdownGroup
                key={filteredNavigationGroups[1].title}
                group={filteredNavigationGroups[1]}
                activeColorClass="text-foreground"
              />
            </div>
          )}

          {/* Compliance standalone item - positioned immediately after Communication Hub */}
          {filteredLossControlItems.length > 0 && (
            <div>
              <SidebarNavGroup
                title=""
                items={filteredLossControlItems}
                activeColorClass="text-foreground"
              />
            </div>
          )}

          {/* Phase 2 Implementation Label */}
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2">
            Phase 2 Implementation
          </div>

          {/* Risk & Insurance and Reports & Analytics groups */}
          {filteredNavigationGroups.slice(2).map((group, index) => (
            <div key={group.title}>
              <SidebarDropdownGroup
                group={group}
                activeColorClass="text-foreground"
              />
            </div>
          ))}

          {/* Admin items */}
          {filteredAdminItems.length > 0 && (
            <div className="mt-4">
              <SidebarNavGroup
                title="Administration"
                items={filteredAdminItems}
                activeColorClass="text-foreground"
              />
            </div>
          )}
        </div>
      </ScrollArea>
    </SidebarContent>
  );
};

export default SidebarNavigation;
