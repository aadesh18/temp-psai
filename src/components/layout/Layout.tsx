
import React, { useState, useEffect } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { SidebarProvider, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';
import AppSidebar from './AppSidebar';
import Navbar from './Navbar';
import BottomTabBar from './BottomTabBar';
import { useAuth } from '@/context/AuthContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const isMobile = useIsMobile();
  const [isInitialized, setIsInitialized] = useState(false);
  
  // Wait for initial render to complete
  useEffect(() => {
    setIsInitialized(true);
  }, []);
  
  // Don't render sidebar until we know the screen size
  if (!isInitialized) {
    return (
      <TooltipProvider>
        <div className="flex min-h-screen w-full max-w-full overflow-x-hidden bg-background">
          <div className="flex-1 min-w-0 w-full">
            <div className="flex flex-col min-h-screen relative overflow-hidden w-full">
              <div className="relative z-10 flex flex-col min-h-screen w-full">
                <Navbar user={user} onLogout={logout} />
                <main className={`
                  flex-1 w-full max-w-full overflow-x-hidden
                  px-4 py-6 sm:px-6 sm:py-8 md:px-12 md:py-10 lg:px-16 lg:py-12
                  max-w-7xl mx-auto
                  ${isMobile ? 'pb-20' : ''}
                `}>
                  <div className="w-full max-w-full overflow-x-hidden space-y-6 sm:space-y-8 md:space-y-10">
                    {children}
                  </div>
                </main>
              </div>
            </div>
          </div>
          {isMobile && <BottomTabBar />}
        </div>
      </TooltipProvider>
    );
  }
  
  return (
    <TooltipProvider>
      <SidebarProvider defaultOpen={!isMobile}>
        <div className="flex min-h-screen w-full max-w-full overflow-x-hidden">
          {/* Main platform supports desktop, tablet, and mobile */}
          {user && <AppSidebar userRole={user.role} />}
          
          <SidebarInset className="flex-1 min-w-0 w-full">
            <div className="flex flex-col min-h-screen relative overflow-hidden w-full !bg-background">
              {/* Theme-aware background color */}
              
              {/* Content with mobile-optimized spacing */}
              <div className="relative z-10 flex flex-col min-h-screen w-full">
                <Navbar user={user} onLogout={logout} />
                
                <main className={`
                  flex-1 w-full max-w-full overflow-x-hidden
                  px-4 py-6 sm:px-6 sm:py-8 md:px-12 md:py-10 lg:px-16 lg:py-12
                  max-w-7xl mx-auto
                  ${isMobile ? 'pb-20' : ''}
                `}>
                  <div className="w-full max-w-full overflow-x-hidden space-y-6 sm:space-y-8 md:space-y-10 animate-fade-in">
                    {children}
                  </div>
                </main>
              </div>
            </div>
          </SidebarInset>
          
          {/* Mobile Bottom Tab Bar */}
          <BottomTabBar />
        </div>
      </SidebarProvider>
    </TooltipProvider>
  );
};

export default Layout;
