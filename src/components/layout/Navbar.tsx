
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Shield, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { getActiveAlerts } from '@/data/mock-data';
import ThemeToggle from './ThemeToggle';
import { useIsMobile } from '@/hooks/use-mobile';

interface NavbarProps {
  user: { name: string; role: string } | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const activeAlerts = getActiveAlerts();
  
  return (
    <nav className="relative border-b-2 border-primary/30 dark:border-border bg-gradient-to-r from-primary via-primary/95 to-primary/90 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-3 px-4 sm:px-6 md:px-8 flex items-center justify-between shadow-lg dark:shadow-none">
      {/* Navbar with primary color gradient background */}
      
      {/* Content */}
      <div className="relative flex items-center w-full justify-between">
        <div className="flex items-center min-w-0 flex-1">
          {/* Sidebar trigger - always visible */}
          <SidebarTrigger className="mr-2 text-white dark:text-gray-300 hover:bg-white/20 dark:hover:bg-slate-800 border border-white/30 dark:border-slate-700 rounded-md p-2 h-8 w-8 sm:h-10 sm:w-10 transition-all duration-200">
            <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
          </SidebarTrigger>
        </div>
        
        <div className="flex items-center gap-1 sm:gap-2 md:gap-4 flex-shrink-0">
          {user && (
            <>
              <ThemeToggle />
              
              {/* <Popover> - Temporarily disabled due to React hooks issue
                <PopoverTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size={isMobile ? "sm" : "icon"} 
                    className="relative text-white hover:bg-white/20 border border-white/30 backdrop-blur-sm rounded-xl p-2"
                  >
                    <Bell className="h-4 w-4" />
                    {activeAlerts.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center text-xs">
                        {activeAlerts.length}
                      </span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-72 sm:w-80 p-0 bg-white border-red-200 mr-2">
                  <div className="px-4 py-2 bg-red-50 border-b font-medium text-red-900 text-sm">
                    Active Alerts ({activeAlerts.length})
                  </div>
                  <div className="max-h-[300px] overflow-auto">
                    {activeAlerts.length === 0 ? (
                      <div className="p-4 text-center text-gray-600 text-sm">No active alerts</div>
                    ) : (
                      activeAlerts.map((alert) => (
                        <div
                          key={alert.id}
                          className="p-3 border-b last:border-b-0 hover:bg-red-50 cursor-pointer"
                          onClick={() => navigate(`/properties/${alert.propertyId}`)}
                        >
                          <div className="flex items-start gap-2">
                            <div className={`status-indicator status-danger mt-1 flex-shrink-0`} />
                            <div className="min-w-0 flex-1">
                              <div className="font-medium text-sm text-red-900">{alert.type.toUpperCase()} ALERT</div>
                              <div className="text-sm text-gray-600 line-clamp-2 break-words">{alert.message}</div>
                              <div className="text-xs text-gray-500 mt-1">
                                {new Date(alert.createdAt).toLocaleString()}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="p-2 border-t">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="w-full hover:bg-red-50 text-red-700 text-sm" 
                      onClick={() => navigate('/alerts')}
                    >
                      View All Alerts
                    </Button>
                  </div>
                </PopoverContent>
              </Popover> */}
              
              {/* Temporary simple bell icon without popover */}
              <Button 
                variant="ghost" 
                size={isMobile ? "sm" : "icon"} 
                className="relative text-white dark:text-gray-300 hover:bg-white/20 dark:hover:bg-slate-800 border border-white/30 dark:border-slate-700 rounded-md p-2"
                onClick={() => navigate('/alerts')}
              >
                <Bell className="h-4 w-4" />
                {activeAlerts.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-background text-primary rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center text-xs font-bold">
                    {activeAlerts.length}
                  </span>
                )}
              </Button>
              
              <div className="flex items-center gap-1 sm:gap-2">
                {!isMobile && (
                  <div className="text-right hidden sm:block">
                    <div className="font-medium text-white dark:text-gray-100 text-sm">{user.name}</div>
                    <div className="text-xs text-white/90 dark:text-gray-400 capitalize">{user.role}</div>
                  </div>
                )}
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={onLogout}
                  className="text-white dark:text-gray-300 hover:bg-white/20 dark:hover:bg-slate-800 border border-white/30 dark:border-slate-700 rounded-md transition-all duration-200 text-xs sm:text-sm px-2 sm:px-3"
                >
                  {isMobile ? 'Out' : 'Logout'}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
