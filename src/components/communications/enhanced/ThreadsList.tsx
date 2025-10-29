import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Clock, Users, Loader2 } from 'lucide-react';
import type { EnhancedMessageThread } from '@/types/enhancedCommunication';

interface ThreadsListProps {
  threads: EnhancedMessageThread[];
  loading: boolean;
  onThreadSelect: (thread: EnhancedMessageThread) => void;
  getThreadTypeIcon: (type: string) => React.ReactNode;
  getThreadTypeColor: (type: string) => string;
}

const ThreadsList: React.FC<ThreadsListProps> = ({
  threads,
  loading,
  onThreadSelect,
  getThreadTypeIcon,
  getThreadTypeColor
}) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / 60000);
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-white" />
        <span className="ml-2 text-white">Loading conversations...</span>
      </div>
    );
  }

  if (threads.length === 0) {
    return (
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-12 text-center">
          <Users className="h-12 w-12 text-white/40 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No conversations found</h3>
          <p className="text-white/60">Start a new conversation to begin communicating with your team.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {threads.map((thread) => {
        const lastMessage = thread.messages?.[thread.messages.length - 1];
        const hasUnread = (thread.unread_count || 0) > 0;

        return (
          <Card 
            key={thread.id}
            className={`bg-white/10 backdrop-blur-md border-white/20 cursor-pointer transition-all hover:bg-white/15 hover:scale-[1.01] ${
              hasUnread ? 'border-l-4 border-l-red-500' : ''
            }`}
            onClick={() => onThreadSelect(thread)}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                {/* Thread Type Icon */}
                <div className={`p-2 bg-white/10 rounded-lg ${getThreadTypeColor(thread.thread_type)}`}>
                  {getThreadTypeIcon(thread.thread_type)}
                </div>

                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`font-semibold truncate text-white ${hasUnread ? 'font-bold' : ''}`}>
                      {thread.subject}
                    </h4>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <div className={`w-2 h-2 rounded-full ${getPriorityColor(thread.priority)}`} />
                      {hasUnread && (
                        <Badge variant="destructive" className="h-5 w-5 p-0 text-xs">
                          {thread.unread_count}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Last Message Preview */}
                  {lastMessage && (
                    <p className="text-sm text-white/70 line-clamp-2 mb-2">
                      <span className="font-medium">{lastMessage.sender_name}: </span>
                      {lastMessage.message_type === 'voice' ? '🎵 Voice message' :
                       lastMessage.message_type === 'photo' ? '📷 Photo' :
                       lastMessage.message_type === 'document' ? '📄 Document' :
                       lastMessage.content}
                    </p>
                  )}

                  {/* Metadata */}
                  <div className="flex items-center justify-between text-xs text-white/60">
                    <div className="flex items-center gap-2">
                      <Clock className="h-3 w-3" />
                      <span>{formatTimestamp(thread.last_message_at)}</span>
                      <span>•</span>
                      <span className="capitalize">{thread.thread_type.replace('_', ' ')}</span>
                      {thread.property_id && (
                        <>
                          <span>•</span>
                          <span>Property ID: {thread.property_id.slice(-6)}</span>
                        </>
                      )}
                    </div>
                    
                    <Badge 
                      variant="outline" 
                      className={`border-white/20 text-xs ${
                        thread.status === 'active' ? 'text-green-400 border-green-400' :
                        thread.status === 'closed' ? 'text-gray-400 border-gray-400' :
                        'text-yellow-400 border-yellow-400'
                      }`}
                    >
                      {thread.status}
                    </Badge>
                  </div>

                  {/* Thread Type Context */}
                  {(thread.maintenance_request_id || thread.emergency_plan_id) && (
                    <div className="mt-2 text-xs text-white/50">
                      {thread.maintenance_request_id && (
                        <span>Work Order: {thread.maintenance_request_id.slice(-8)}</span>
                      )}
                      {thread.emergency_plan_id && (
                        <span>Emergency Plan: {thread.emergency_plan_id.slice(-8)}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default ThreadsList;