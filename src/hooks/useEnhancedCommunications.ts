import { useAuth } from '@/context/AuthContext';
import { useThreads } from './communications/useThreads';
import { useThreadMutations } from './communications/useThreadMutations';
import { useRealtimeSubscriptions } from './communications/useRealtimeSubscriptions';

export const useEnhancedCommunications = () => {
  const { user } = useAuth();
  const { threads, loading, error, fetchThreads } = useThreads(user?.id);
  const { createThread, sendMessage, markAsRead, getThreadMessages } = useThreadMutations({
    userId: user?.id,
    userRole: user?.role,
    onRefresh: fetchThreads
  });

  useRealtimeSubscriptions(user?.id, fetchThreads);

  return {
    threads,
    loading,
    error,
    createThread,
    sendMessage,
    markAsRead,
    getThreadMessages,
    refreshThreads: fetchThreads
  };
};
