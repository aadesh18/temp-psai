import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  Home,
  Wrench,
  MessageSquare,
  MapPin,
  Calendar,
  FileText,
  CreditCard,
  Settings,
  Bell,
  Phone,
  LogOut,
  Building,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { TenantProfile } from '@/types/tenant';
import { Separator } from '@/components/ui/separator';

interface TenantSidebarProps {
  tenantProfile: TenantProfile;
  onClose?: () => void;
}

const TenantSidebar: React.FC<TenantSidebarProps> = ({ tenantProfile }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';

  const mainMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/tenant?tab=requests' },
    { id: 'requests', label: 'Maintenance', icon: Wrench, path: '/tenant?tab=requests' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, path: '/tenant?tab=communication' },
    { id: 'tracking', label: 'Live Tracking', icon: MapPin, path: '/tenant?tab=tracking' },
    { id: 'amenities', label: 'Amenities', icon: Calendar, path: '/tenant?tab=amenities' },
  ];

  const additionalItems = [
    { id: 'documents', label: 'Documents', icon: FileText, path: '/tenant/documents' },
    { id: 'payments', label: 'Payments', icon: CreditCard, path: '/tenant/payments' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/tenant?tab=profile' },
  ];

  const quickActions = [
    { id: 'notifications', label: 'Notifications', icon: Bell, action: () => console.log('Open notifications') },
    { id: 'emergency', label: 'Emergency', icon: Phone, action: () => console.log('Emergency contact') },
  ];

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/tenant-auth');
  };

  const isActive = (path: string) => {
    return location.pathname + location.search === path;
  };

  const getInitials = () => {
    const name = tenantProfile.property?.name || 'Tenant';
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <Sidebar className={`${collapsed ? 'w-14' : 'w-64'} bg-card border-r border-border`}>
      <SidebarHeader className="p-4 border-b border-border">
        {!collapsed && (
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12 border-2 border-primary/20">
              <AvatarImage src="" />
              <AvatarFallback className="bg-primary text-white">
                {getInitials()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <p className="font-semibold text-foreground text-sm truncate">
                Unit {tenantProfile.unit_number}
              </p>
              <p className="text-xs text-muted-foreground truncate flex items-center gap-1">
                <Building className="h-3 w-3" />
                {tenantProfile.property?.name || 'Your Property'}
              </p>
            </div>
          </div>
        )}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground">Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => navigate(item.path)}
                    className={`${
                      isActive(item.path)
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'text-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    {!collapsed && <span>{item.label}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <Separator className="bg-border my-2" />

        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground">More</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {additionalItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => navigate(item.path)}
                    className={`${
                      isActive(item.path)
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'text-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    {!collapsed && <span>{item.label}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <Separator className="bg-border my-2" />

        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground">Quick Actions</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {quickActions.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={item.action}
                    className="text-foreground hover:bg-muted hover:text-foreground"
                  >
                    <item.icon className="h-5 w-5" />
                    {!collapsed && <span>{item.label}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleSignOut}
              className="text-destructive hover:bg-destructive/10 hover:text-destructive font-medium"
            >
              <LogOut className="h-5 w-5" />
              {!collapsed && <span>Sign Out</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default TenantSidebar;
