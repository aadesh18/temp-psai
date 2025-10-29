import React, { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, Check, Wrench, MessageSquare, Calendar, AlertCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

interface Notification {
  id: string;
  type: 'maintenance' | 'message' | 'event' | 'alert';
  title: string;
  message: string;
  created_at: string;
  read: boolean;
  link?: string;
}

interface NotificationCenterProps {
  tenantProfileId: string;
  propertyId: string;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({ tenantProfileId, propertyId }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    loadNotifications();
    
    // Subscribe to real-time notifications
    const channel = supabase
      .channel('tenant-notifications')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'tenant_messages',
          filter: `property_id=eq.${propertyId}`
        },
        () => {
          loadNotifications();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [propertyId]);

  const loadNotifications = async () => {
    try {
      const { data, error } = await supabase
        .from('tenant_messages')
        .select(`
          *,
          tenant_message_reads!left(read_at)
        `)
        .eq('property_id', propertyId)
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;

      const notifs = data?.map(msg => ({
        id: msg.id,
        type: msg.type as any,
        title: msg.title,
        message: msg.message,
        created_at: msg.created_at,
        read: msg.tenant_message_reads && msg.tenant_message_reads.length > 0,
        link: msg.action_url
      })) || [];

      setNotifications(notifs);
      setUnreadCount(notifs.filter(n => !n.read).length);
    } catch (error) {
      console.error('Error loading notifications:', error);
    }
  };

  const markAsRead = async (notificationId: string) => {
    try {
      await supabase
        .from('tenant_message_reads')
        .upsert({
          message_id: notificationId,
          tenant_id: tenantProfileId
        }, {
          onConflict: 'message_id,tenant_id'
        });
      
      loadNotifications();
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  const markAllAsRead = async () => {
    try {
      const unreadNotifs = notifications.filter(n => !n.read);
      for (const notif of unreadNotifs) {
        await supabase
          .from('tenant_message_reads')
          .upsert({
            message_id: notif.id,
            tenant_id: tenantProfileId
          }, {
            onConflict: 'message_id,tenant_id'
          });
      }
      loadNotifications();
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'maintenance': return <Wrench className="h-4 w-4" />;
      case 'message': return <MessageSquare className="h-4 w-4" />;
      case 'event': return <Calendar className="h-4 w-4" />;
      case 'alert': return <AlertCircle className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative text-white hover:bg-white/10">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge 
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-xs"
            >
              {unreadCount > 9 ? '9+' : unreadCount}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      
      <SheetContent className="backdrop-blur-lg bg-black/60 border-l border-white/10 text-white w-full sm:max-w-md">
        <SheetHeader>
          <div className="flex items-center justify-between">
            <SheetTitle className="text-white">Notifications</SheetTitle>
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={markAllAsRead}
                className="text-cyan-400 hover:text-cyan-300"
              >
                <Check className="h-4 w-4 mr-1" />
                Mark all read
              </Button>
            )}
          </div>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-8rem)] mt-4">
          <div className="space-y-2">
            {notifications.length === 0 ? (
              <div className="text-center py-8 text-white/60">
                <Bell className="h-12 w-12 mx-auto mb-2 opacity-40" />
                <p>No notifications</p>
              </div>
            ) : (
              notifications.map((notif, index) => (
                <React.Fragment key={notif.id}>
                  <div
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      notif.read
                        ? 'bg-white/5 hover:bg-white/10'
                        : 'bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30'
                    }`}
                    onClick={() => {
                      markAsRead(notif.id);
                      if (notif.link) {
                        window.location.href = notif.link;
                      }
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${
                        notif.read ? 'bg-white/10' : 'bg-cyan-500/50'
                      }`}>
                        {getIcon(notif.type)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold text-sm text-white truncate">
                            {notif.title}
                          </h4>
                          {!notif.read && (
                            <div className="flex-shrink-0 w-2 h-2 rounded-full bg-cyan-400" />
                          )}
                        </div>
                        
                        <p className="text-xs text-white/70 line-clamp-2 mt-1">
                          {notif.message}
                        </p>
                        
                        <p className="text-xs text-white/50 mt-1">
                          {new Date(notif.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {index < notifications.length - 1 && (
                    <Separator className="bg-white/10" />
                  )}
                </React.Fragment>
              ))
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};

export default NotificationCenter;
