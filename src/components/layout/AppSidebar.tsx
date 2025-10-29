
import React from 'react';
import { Sidebar } from '@/components/ui/sidebar';
import { UserRole } from '@/types';
import SidebarHeader from './sidebar/SidebarHeader';
import SidebarNavigation from './sidebar/SidebarNavigation';

interface AppSidebarProps {
  userRole: UserRole;
}

const AppSidebar: React.FC<AppSidebarProps> = ({ userRole }) => {
  return (
    <Sidebar
      className="border-r-2 border-primary/20 dark:border-border"
      style={{ 
        backgroundColor: 'hsl(var(--sidebar-background))',
        opacity: 1,
        zIndex: 20
      }}
      collapsible="offcanvas"
    >
      <SidebarHeader />
      <SidebarNavigation userRole={userRole} />
    </Sidebar>
  );
};

export default AppSidebar;
