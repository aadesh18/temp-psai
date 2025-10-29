import React from 'react';
import { Menu, WifiOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TenantProfile, AppBranding } from '@/types/tenant';
import NotificationCenter from './NotificationCenter';
import { useOfflineRequestSync } from '@/hooks/useOfflineRequestSync';
import { useSidebar } from '@/components/ui/sidebar';

interface TenantHeaderProps {
  tenantProfile: TenantProfile;
  appBranding: AppBranding;
}

const TenantHeader: React.FC<TenantHeaderProps> = ({ tenantProfile, appBranding }) => {
  const { isOnline, pendingCount } = useOfflineRequestSync(tenantProfile);
  const { toggleSidebar } = useSidebar();

  return (
    <header className="bg-card border-b border-border px-4 py-4 shadow-sm sticky top-0 z-20">
      <div className="flex items-center justify-between">
        {/* Left: Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="text-foreground hover:bg-muted"
          onClick={toggleSidebar}
        >
          <Menu className="h-6 w-6" />
        </Button>

        {/* Center: Title */}
        <h1 className="text-xl font-bold text-foreground">Home</h1>

        {/* Right: Notification Bell */}
        <div className="flex items-center gap-2">
          {!isOnline && (
            <Badge variant="outline" className="bg-amber-500/10 border-amber-600 text-amber-700 gap-1 text-xs px-2">
              <WifiOff className="h-3 w-3" />
            </Badge>
          )}
          <NotificationCenter
            tenantProfileId={tenantProfile.id}
            propertyId={tenantProfile.property_id}
          />
        </div>
      </div>
    </header>
  );
};

export default TenantHeader;
