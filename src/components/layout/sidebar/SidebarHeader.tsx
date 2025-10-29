
import React from 'react';
import { SidebarHeader as SidebarHeaderComponent } from '@/components/ui/sidebar';
import { useSidebar } from '@/components/ui/sidebar';

const SidebarHeader: React.FC = () => {
  try {
    const { state } = useSidebar();
    const isCollapsed = state === 'collapsed';

    return (
      <SidebarHeaderComponent 
        className="border-b border-border p-4 bg-sidebar"
        style={{ backgroundColor: 'hsl(var(--sidebar-background))' }}
      >
        <div className="flex items-center justify-center">
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <img
                src="/lovable-uploads/1914b580-f531-4bbb-b482-12c359596bae.png"
                alt="PropertyShield AI"
                className="h-10 w-auto"
              />
            </div>
          )}
        </div>
      </SidebarHeaderComponent>
    );
  } catch (error) {
    console.error('SidebarHeader error:', error);
    return (
      <div 
        className="border-b border-border p-4 bg-sidebar"
        style={{ backgroundColor: 'hsl(var(--sidebar-background))' }}
      >
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-3">
            <img
              src="/lovable-uploads/1914b580-f531-4bbb-b482-12c359596bae.png"
              alt="PropertyShield AI"
              className="h-10 w-auto"
            />
          </div>
        </div>
      </div>
    );
  }
};

export default SidebarHeader;
