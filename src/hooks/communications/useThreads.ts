import { useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { EnhancedMessageThread } from '@/types/enhancedCommunication';

export const useThreads = (userId: string | undefined) => {
  const [threads, setThreads] = useState<EnhancedMessageThread[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchThreads = useCallback(async () => {
    if (!userId) return;

    try {
      setLoading(true);
      
      const { data: threadsData, error: threadsError } = await supabase
        .from('enhanced_message_threads')
        .select(`
          *,
          enhanced_messages(
            id,
            sender_id,
            sender_role,
            content,
            message_type,
            created_at
          )
        `)
        .order('last_message_at', { ascending: false });

      if (threadsError) throw threadsError;

      const threadIds = threadsData?.map(t => t.id) || [];
      const { data: unreadData } = await supabase
        .from('enhanced_messages')
        .select('thread_id')
        .in('thread_id', threadIds)
        .not('sender_id', 'eq', userId)
        .not('id', 'in', supabase
          .from('message_read_status')
          .select('message_id')
          .eq('user_id', userId)
        );

      const unreadCounts = unreadData?.reduce((acc, msg) => {
        acc[msg.thread_id] = (acc[msg.thread_id] || 0) + 1;
        return acc;
      }, {} as Record<string, number>) || {};

      const formattedThreads: EnhancedMessageThread[] = threadsData?.map(thread => ({
        id: thread.id,
        thread_type: thread.thread_type as 'work_order' | 'emergency' | 'property' | 'general',
        property_id: thread.property_id,
        maintenance_request_id: thread.maintenance_request_id,
        emergency_plan_id: thread.emergency_plan_id,
        subject: thread.subject,
        priority: thread.priority as 'low' | 'medium' | 'high' | 'urgent',
        status: thread.status as 'active' | 'closed' | 'archived',
        last_message_at: thread.last_message_at || '',
        created_by: thread.created_by,
        created_at: thread.created_at || '',
        updated_at: thread.updated_at || '',
        metadata: (thread.metadata as Record<string, any>) || {},
        messages: thread.enhanced_messages?.map((msg: any) => ({
          id: msg.id,
          thread_id: '',
          sender_id: msg.sender_id,
          sender_role: msg.sender_role,
          content: msg.content,
          message_type: msg.message_type as 'text' | 'voice' | 'photo' | 'document' | 'system',
          attachments: [],
          ai_processed: false,
          ai_metadata: {},
          created_at: msg.created_at || '',
          updated_at: msg.updated_at || '',
          sender_name: 'Unknown User'
        })) || [],
        unread_count: unreadCounts[thread.id] || 0
      })) || [];

      setThreads(formattedThreads);
    } catch (err) {
      console.error('Error fetching threads:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch threads');
    } finally {
      setLoading(false);
    }
  }, [userId]);

  return { threads, loading, error, fetchThreads, setThreads };
};
