import { useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export const useRealtimeSubscriptions = (userId: string | undefined, onUpdate: () => void) => {
  useEffect(() => {
    if (!userId) return;

    const threadsChannel = supabase
      .channel('enhanced-message-threads')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'enhanced_message_threads'
        },
        () => onUpdate()
      )
      .subscribe();

    const messagesChannel = supabase
      .channel('enhanced-messages')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'enhanced_messages'
        },
        () => onUpdate()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(threadsChannel);
      supabase.removeChannel(messagesChannel);
    };
  }, [userId, onUpdate]);
};
