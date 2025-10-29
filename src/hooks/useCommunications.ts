
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Communication } from '@/types';

export const useCommunications = (limit = 5) => {
  const [communications, setCommunications] = useState<Communication[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCommunications = async () => {
      try {
        setLoading(true);
        console.log('Fetching communications...');
        
        // Fetch recent communications
        const { data: communicationsData, error: commError } = await supabase
          .from('communications')
          .select(`
            id,
            type,
            title,
            content,
            priority,
            created_at,
            scheduled_for,
            sent_at,
            sender_id,
            property_id
          `)
          .order('created_at', { ascending: false })
          .limit(limit);

        if (commError) {
          console.error('Communications query error:', commError);
          throw commError;
        }

        console.log('Communications data received:', communicationsData);

        // Transform the data to match our Communication type
        const transformedCommunications: Communication[] = (communicationsData || []).map(comm => ({
          id: comm.id,
          type: comm.type,
          propertyId: comm.property_id,
          senderId: comm.sender_id,
          recipientIds: [], // Will be populated from junction table if needed
          title: comm.title,
          content: comm.content,
          priority: comm.priority,
          channels: ['email'], // Default channels
          scheduledFor: comm.scheduled_for,
          sentAt: comm.sent_at,
          readBy: {}, // Will be populated from recipients table if needed
          responses: [],
          attachments: [],
          createdAt: comm.created_at
        }));

        console.log('Transformed communications:', transformedCommunications);
        setCommunications(transformedCommunications);

        // Count communications that have been sent as unread
        const sentCommunications = transformedCommunications.filter(comm => comm.sentAt);
        setUnreadCount(sentCommunications.length);

      } catch (err) {
        console.error('Error fetching communications:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch communications');
      } finally {
        setLoading(false);
      }
    };

    fetchCommunications();

    // Set up real-time subscription for communications
    const channel = supabase
      .channel('communications-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'communications'
        },
        (payload) => {
          console.log('Real-time communications update:', payload);
          fetchCommunications();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [limit]);

  return { communications, unreadCount, loading, error };
};
