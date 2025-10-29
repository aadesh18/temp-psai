import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Wrench, AlertTriangle, Building, MessageSquare } from 'lucide-react';
import { useEnhancedCommunications } from '@/hooks/useEnhancedCommunications';
import { useAuth } from '@/context/AuthContext';
import ThreadsList from './ThreadsList';
import MessageThread from './MessageThread';
import CreateThreadModal from './CreateThreadModal';
import CommunicationsStats from './stats/CommunicationsStats';
import ThreadFilters from './filters/ThreadFilters';
import type { EnhancedMessageThread } from '@/types/enhancedCommunication';

const EnhancedCommunicationsHub: React.FC = () => {
  const { user } = useAuth();
  const { threads, loading, createThread, sendMessage, markAsRead } = useEnhancedCommunications();
  const [selectedThread, setSelectedThread] = useState<EnhancedMessageThread | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  React.useEffect(() => {
    console.log('[EnhancedCommunicationsHub] showCreateModal changed:', showCreateModal);
  }, [showCreateModal]);

  const getThreadTypeIcon = (type: string) => {
    switch (type) {
      case 'work_order': return <Wrench className="h-4 w-4" />;
      case 'emergency': return <AlertTriangle className="h-4 w-4" />;
      case 'property': return <Building className="h-4 w-4" />;
      default: return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getThreadTypeColor = (type: string) => {
    switch (type) {
      case 'work_order': return 'text-blue-400';
      case 'emergency': return 'text-red-400';
      case 'property': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  const filteredThreads = threads.filter(thread => {
    switch (activeFilter) {
      case 'unread': return (thread.unread_count || 0) > 0;
      case 'work_orders': return thread.thread_type === 'work_order';
      case 'emergency': return thread.thread_type === 'emergency';
      case 'my_threads': return thread.created_by === user?.id;
      default: return true;
    }
  });

  const totalUnread = threads.reduce((sum, thread) => sum + (thread.unread_count || 0), 0);

  if (selectedThread) {
    return (
      <MessageThread
        thread={selectedThread}
        onBack={() => setSelectedThread(null)}
        onSendMessage={sendMessage}
        onMarkAsRead={markAsRead}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Communications Hub</h1>
          <p className="text-white/60">Cross-platform messaging for all stakeholders</p>
        </div>
        <div className="flex items-center gap-3">
          {totalUnread > 0 && (
            <Badge variant="destructive" className="px-3 py-1">
              {totalUnread} unread
            </Badge>
          )}
          <Button 
            type="button"
            onClick={() => {
              console.log('[EnhancedCommunicationsHub] "+ New Thread" button clicked');
              setShowCreateModal(true);
            }}
            className="bg-red-600 hover:bg-red-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Thread
          </Button>
        </div>
      </div>

      <CommunicationsStats threads={threads} />

      <ThreadFilters
        threads={threads}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      >
        <ThreadsList
          threads={filteredThreads}
          loading={loading}
          onThreadSelect={setSelectedThread}
          getThreadTypeIcon={getThreadTypeIcon}
          getThreadTypeColor={getThreadTypeColor}
        />
      </ThreadFilters>

      <CreateThreadModal
        open={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreateThread={createThread}
      />
    </div>
  );
};

export default EnhancedCommunicationsHub;
