import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface TenantMessage {
  id: string;
  content: string;
  sender_role: string;
  created_at: string;
  sender_id: string;
  thread_id: string;
  message_type: string;
  ai_metadata?: any;
}

export const useTenantMessages = (tenantProfileId: string, propertyId: string) => {
  const [messages, setMessages] = useState<TenantMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true);

        // Fetch recent messages/announcements
        // For now, we'll fetch from enhanced_messages table
        const { data, error: fetchError } = await supabase
          .from('enhanced_messages')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(10);

        if (fetchError) throw fetchError;

        setMessages(data || []);
        setError(null);
      } catch (err) {
        console.error('Error fetching messages:', err);
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    if (tenantProfileId && propertyId) {
      fetchMessages();

      // Subscribe to real-time updates
      const channel = supabase
        .channel('tenant_messages')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'enhanced_messages',
          },
          () => {
            fetchMessages();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [tenantProfileId, propertyId]);

  return { messages, loading, error };
};
