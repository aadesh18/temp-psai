import { useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import type { 
  CreateThreadRequest, 
  SendMessageRequest,
  EnhancedMessage 
} from '@/types/enhancedCommunication';

interface UseThreadMutationsProps {
  userId: string | undefined;
  userRole: string | undefined;
  onRefresh: () => void;
}

export const useThreadMutations = ({ userId, userRole, onRefresh }: UseThreadMutationsProps) => {
  const createThread = useCallback(async (request: CreateThreadRequest) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      const { data: thread, error: threadError } = await supabase
        .from('enhanced_message_threads')
        .insert({
          thread_type: request.thread_type,
          subject: request.subject,
          priority: request.priority || 'medium',
          property_id: request.property_id,
          maintenance_request_id: request.maintenance_request_id,
          emergency_plan_id: request.emergency_plan_id,
          created_by: userId
        })
        .select()
        .single();

      if (threadError) throw threadError;

      const { data: message, error: messageError } = await supabase
        .from('enhanced_messages')
        .insert({
          sender_id: userId,
          sender_role: userRole,
          content: request.initial_message
        } as any)
        .select()
        .single();

      if (messageError) throw messageError;

      const participantsToInsert = [
        {
          message_id: message.id,
          participant_id: userId,
          participant_role: userRole as any,
          participant_type: 'creator'
        },
        ...request.participants.map(p => ({
          message_id: message.id,
          participant_id: p.participant_id,
          participant_role: p.participant_role as any,
          participant_type: p.participant_type
        }))
      ];

      const { error: participantsError } = await supabase
        .from('message_participants')
        .insert(participantsToInsert);

      if (participantsError) throw participantsError;

      toast.success('Message thread created successfully');
      onRefresh();
      return thread;
    } catch (err) {
      console.error('Error creating thread:', err);
      toast.error('Failed to create thread');
      throw err;
    }
  }, [userId, userRole, onRefresh]);

  const sendMessage = useCallback(async (request: SendMessageRequest) => {
    if (!userId) throw new Error('User not authenticated');

    try {
      const { data: message, error: messageError } = await supabase
        .from('enhanced_messages')
        .insert({
          sender_id: userId,
          sender_role: userRole,
          content: request.content,
          message_type: request.message_type || 'text',
          attachments: request.attachments || [],
          voice_note_url: request.voice_note_url,
          reply_to_message_id: request.reply_to_message_id
        } as any)
        .select()
        .single();

      if (messageError) throw messageError;

      await supabase
        .from('enhanced_message_threads')
        .update({ last_message_at: new Date().toISOString() })
        .eq('id', request.thread_id);

      onRefresh();
      return message;
    } catch (err) {
      console.error('Error sending message:', err);
      toast.error('Failed to send message');
      throw err;
    }
  }, [userId, userRole, onRefresh]);

  const markAsRead = useCallback(async (messageIds: string[]) => {
    if (!userId || messageIds.length === 0) return;

    try {
      const readStatuses = messageIds.map(messageId => ({
        message_id: messageId,
        user_id: userId
      }));

      await supabase
        .from('message_read_status')
        .upsert(readStatuses, { 
          onConflict: 'message_id,user_id',
          ignoreDuplicates: true 
        });

      onRefresh();
    } catch (err) {
      console.error('Error marking messages as read:', err);
    }
  }, [userId, onRefresh]);

  const getThreadMessages = useCallback(async (threadId: string): Promise<EnhancedMessage[]> => {
    try {
      const { data: messages, error } = await supabase
        .from('enhanced_messages')
        .select('*')
        .eq('thread_id', threadId)
        .order('created_at', { ascending: true });

      if (error) throw error;

      const { data: readStatuses } = await supabase
        .from('message_read_status')
        .select('message_id')
        .eq('user_id', userId || '')
        .in('message_id', messages?.map(m => m.id) || []);

      const readMessageIds = new Set(readStatuses?.map(rs => rs.message_id) || []);

      return messages?.map(msg => ({
        id: msg.id,
        thread_id: msg.thread_id,
        sender_id: msg.sender_id,
        sender_role: msg.sender_role,
        content: msg.content,
        message_type: msg.message_type as 'text' | 'voice' | 'photo' | 'document' | 'system',
        attachments: Array.isArray(msg.attachments) ? msg.attachments.map((att: any) => ({
          id: att.id || '',
          fileName: att.fileName || '',
          fileUrl: att.fileUrl || '',
          fileType: att.fileType || '',
          fileSize: att.fileSize || 0
        })) : [],
        voice_note_url: msg.voice_note_url || undefined,
        voice_note_transcript: msg.voice_note_transcript || undefined,
        ai_processed: msg.ai_processed || false,
        ai_metadata: (msg.ai_metadata as Record<string, any>) || {},
        reply_to_message_id: msg.reply_to_message_id || undefined,
        created_at: msg.created_at || '',
        updated_at: msg.updated_at || '',
        sender_name: 'Unknown User',
        is_read: readMessageIds.has(msg.id)
      })) || [];
    } catch (err) {
      console.error('Error fetching thread messages:', err);
      return [];
    }
  }, [userId]);

  return { createThread, sendMessage, markAsRead, getThreadMessages };
};
