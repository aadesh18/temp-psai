import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { AlertCircle, Bell, Calendar, Wrench, ChevronRight, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Autoplay from 'embla-carousel-autoplay';

const DEMO_PROPERTY_ID = '550e8400-e29b-41d4-a716-446655440200';

const isValidUUID = (str: string): boolean => {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(str);
};

interface TenantMessage {
  id: string;
  type: 'announcement' | 'maintenance' | 'event' | 'alert';
  title: string;
  message: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  created_at: string;
  image_url?: string;
  action_url?: string;
  read: boolean;
}

interface MessageCarouselProps {
  tenantProfileId: string;
  propertyId: string;
}

const MessageCarousel: React.FC<MessageCarouselProps> = ({ tenantProfileId, propertyId }) => {
  const [messages, setMessages] = useState<TenantMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const targetPropertyId = isValidUUID(propertyId) ? propertyId : DEMO_PROPERTY_ID;

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  const loadMessages = async () => {
    try {
      const { data: messagesData, error } = await supabase
        .from('tenant_messages')
        .select(`
          *,
          tenant_message_reads!left(read_at)
        `)
        .eq('property_id', targetPropertyId)
        .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`)
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) {
        console.error('Error loading messages:', error);
        throw error;
      }

      const messagesWithReadStatus: TenantMessage[] = messagesData?.map(msg => ({
        id: msg.id,
        type: msg.type as 'announcement' | 'maintenance' | 'event' | 'alert',
        title: msg.title,
        message: msg.message,
        priority: msg.priority as 'low' | 'medium' | 'high' | 'urgent',
        created_at: msg.created_at,
        image_url: msg.image_url || undefined,
        action_url: msg.action_url || undefined,
        read: msg.tenant_message_reads && msg.tenant_message_reads.length > 0
      })) || [];

      setMessages(messagesWithReadStatus);
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
    
    // Subscribe to real-time updates
    const channel = supabase
      .channel('tenant-messages')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'tenant_messages',
          filter: `property_id=eq.${targetPropertyId}`
        },
        () => {
          loadMessages();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [targetPropertyId, tenantProfileId]);

  const markAsRead = async (messageId: string) => {
    try {
      await supabase
        .from('tenant_message_reads')
        .upsert({
          message_id: messageId,
          tenant_id: tenantProfileId
        }, {
          onConflict: 'message_id,tenant_id'
        });
      
      loadMessages();
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'maintenance': return <Wrench className="h-5 w-5" />;
      case 'event': return <Calendar className="h-5 w-5" />;
      case 'alert': return <AlertCircle className="h-5 w-5" />;
      default: return <Bell className="h-5 w-5" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500/90';
      case 'high': return 'bg-orange-500/90';
      case 'medium': return 'bg-cyan-500/90';
      default: return 'bg-gray-500/90';
    }
  };

  if (loading) {
    return (
      <div className="mb-6">
        <Card className="bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="h-24 flex items-center justify-center">
              <div className="animate-pulse text-muted-foreground">Loading messages...</div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="mb-6">
        <Card className="bg-card/50 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="h-24 flex items-center justify-center">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Info className="h-5 w-5" />
                <span>No announcements at this time</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mb-4">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[plugin.current]}
        className="w-full"
      >
        <CarouselContent>
          {messages.map((message) => (
            <CarouselItem key={message.id}>
              <Card 
                className="relative overflow-hidden backdrop-blur-lg bg-white/10 border-white/20 shadow-xl"
                onClick={() => markAsRead(message.id)}
              >
                {message.image_url && (
                  <div className="h-32 overflow-hidden">
                    <img 
                      src={message.image_url} 
                      alt={message.title}
                      className="w-full h-full object-cover opacity-40"
                    />
                  </div>
                )}
                
                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className={`p-2 rounded-lg ${getPriorityColor(message.priority)} text-white`}>
                        {getIcon(message.type)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-white text-sm">{message.title}</h3>
                        <p className="text-xs text-white/60">
                          {new Date(message.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    
                    {!message.read && (
                      <Badge variant="secondary" className="bg-cyan-500/90 text-white text-xs">
                        New
                      </Badge>
                    )}
                  </div>
                  
                  <p className="text-sm text-white/80 line-clamp-2">
                    {message.message}
                  </p>
                  
                  {message.action_url && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full text-cyan-400 hover:text-cyan-300 hover:bg-white/10"
                      onClick={() => navigate(message.action_url!)}
                    >
                      Learn More <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  )}
                </div>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-2 bg-white/10 border-white/20 text-white" />
        <CarouselNext className="right-2 bg-white/10 border-white/20 text-white" />
      </Carousel>
    </div>
  );
};

export default MessageCarousel;
