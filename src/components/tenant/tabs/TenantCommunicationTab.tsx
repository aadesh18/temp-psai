import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { supabase } from '@/integrations/supabase/client';
import { 
  MessageSquare, 
  Send, 
  User, 
  Wrench,
  Camera,
  Mic
} from 'lucide-react';
import { toast } from 'sonner';
import EmptyState from '../components/EmptyState';

interface TenantProfile {
  id: string;
}

interface Communication {
  id: string;
  sender_type: 'tenant' | 'property_manager' | 'technician';
  sender_id: string;
  content: string;
  message_type: 'text' | 'photo' | 'video' | 'voice';
  media_url?: string;
  created_at: string;
  maintenance_request?: {
    id: string;
    title: string;
  };
}

interface TenantCommunicationTabProps {
  tenantProfile: TenantProfile;
}

const TenantCommunicationTab: React.FC<TenantCommunicationTabProps> = ({ tenantProfile }) => {
  const [communications, setCommunications] = useState<Communication[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCommunications();
    
    // Set up real-time subscription
    const channel = supabase
      .channel('tenant_communications')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'tenant_communications',
          filter: `tenant_profile_id=eq.${tenantProfile.id}`
        },
        (payload) => {
          const newComm = payload.new as Communication;
          setCommunications(prev => [newComm, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [tenantProfile.id]);

  const loadCommunications = async () => {
    try {
      const { data, error } = await supabase
        .from('tenant_communications')
        .select(`
          *,
          maintenance_request:maintenance_requests(id, title)
        `)
        .eq('tenant_profile_id', tenantProfile.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCommunications(data as any || []);
    } catch (error) {
      console.error('Error loading communications:', error);
      toast.error('Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim()) return;

    try {
      const { error } = await supabase
        .from('tenant_communications')
        .insert({
          tenant_profile_id: tenantProfile.id,
          sender_type: 'tenant',
          sender_id: (await supabase.auth.getUser()).data.user?.id,
          content: newMessage.trim(),
          message_type: 'text'
        });

      if (error) throw error;

      setNewMessage('');
      toast.success('Message sent!');
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message');
    }
  };

  const getSenderIcon = (senderType: string) => {
    switch (senderType) {
      case 'technician':
        return Wrench;
      case 'property_manager':
        return User;
      default:
        return MessageSquare;
    }
  };

  const getSenderColor = (senderType: string) => {
    switch (senderType) {
      case 'technician':
        return 'bg-blue-100 text-blue-800';
      case 'property_manager':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatSenderType = (senderType: string) => {
    switch (senderType) {
      case 'property_manager':
        return 'Property Manager';
      case 'technician':
        return 'Technician';
      default:
        return 'You';
    }
  };

  if (loading) {
    return (
      <div className="p-4 space-y-4">
        <div className="h-8 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl animate-pulse"></div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border bg-card">
        <h2 className="text-xl font-semibold flex items-center gap-2 text-foreground">
          <MessageSquare className="h-5 w-5 text-primary" />
          Messages
        </h2>
        <p className="text-sm text-muted-foreground">
          Communicate with your property manager and maintenance team
        </p>
      </div>

      {/* Messages List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-background">
        {communications.length === 0 ? (
          <EmptyState
            icon={MessageSquare}
            title="No Messages"
            description="No messages yet. Send your first message to get started."
          />
        ) : (
          communications.map((comm) => {
            const SenderIcon = getSenderIcon(comm.sender_type);
            const isFromUser = comm.sender_type === 'tenant';

            return (
              <div
                key={comm.id}
                className={`flex ${isFromUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-xs lg:max-w-md ${isFromUser ? 'order-2' : 'order-1'}`}>
                  <div className={`flex items-start gap-2 ${isFromUser ? 'flex-row-reverse' : 'flex-row'}`}>
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        <SenderIcon className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>

                    <div className={`flex flex-col ${isFromUser ? 'items-end' : 'items-start'}`}>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className={getSenderColor(comm.sender_type)}>
                          {formatSenderType(comm.sender_type)}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(comm.created_at).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>

                      <div
                        className={`rounded-lg p-3 max-w-full ${
                          isFromUser
                            ? 'bg-primary text-white'
                            : 'bg-card border border-border text-foreground'
                        }`}
                      >
                        <p className="text-sm">{comm.content}</p>

                        {comm.maintenance_request && (
                          <div className="mt-2 pt-2 border-t border-current/20">
                            <p className="text-xs opacity-75">
                              Re: {comm.maintenance_request.title}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-border bg-card">
        <form onSubmit={handleSendMessage} className="space-y-3">
          <div className="flex gap-2">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1"
            />
            <Button type="submit" size="icon" disabled={!newMessage.trim()} className="bg-primary hover:bg-primary/90">
              <Send className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" size="sm" type="button" className="gap-2">
              <Camera className="h-4 w-4" />
              Photo
            </Button>
            <Button variant="outline" size="sm" type="button" className="gap-2">
              <Mic className="h-4 w-4" />
              Voice
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TenantCommunicationTab;