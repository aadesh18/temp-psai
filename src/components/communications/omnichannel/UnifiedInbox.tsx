import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  MessageSquare, 
  Phone, 
  Video, 
  Mail, 
  MessageCircle,
  Clock,
  User,
  Tag,
  Zap,
  Bot,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { CommunicationThread, ThreadMessage } from '@/types/communication';

interface UnifiedInboxProps {
  threads: CommunicationThread[];
  selectedThread?: CommunicationThread;
  onThreadSelect: (thread: CommunicationThread) => void;
  onCreateTask: (threadId: string, message: ThreadMessage) => void;
}

const UnifiedInbox: React.FC<UnifiedInboxProps> = ({
  threads,
  selectedThread,
  onThreadSelect,
  onCreateTask
}) => {
  const [filter, setFilter] = useState('all');
  
  const getChannelIcon = (channelType: string) => {
    switch (channelType) {
      case 'sms': return <MessageSquare className="h-4 w-4" />;
      case 'whatsapp': return <MessageCircle className="h-4 w-4" />;
      case 'email': return <Mail className="h-4 w-4" />;
      case 'voice': return <Phone className="h-4 w-4" />;
      case 'video': return <Video className="h-4 w-4" />;
      default: return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getChannelColor = (channelType: string) => {
    switch (channelType) {
      case 'sms': return 'text-blue-400';
      case 'whatsapp': return 'text-green-400';
      case 'email': return 'text-purple-400';
      case 'voice': return 'text-orange-400';
      case 'video': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const filteredThreads = threads.filter(thread => {
    switch (filter) {
      case 'unread': return thread.unreadCount > 0;
      case 'urgent': return thread.priority === 'urgent';
      case 'tasks': return thread.tasks.some(task => task.status === 'pending');
      case 'ai': return thread.messages.some(msg => msg.aiProcessed);
      default: return true;
    }
  });

  return (
    <div className="space-y-4">
      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {[
          { id: 'all', label: 'All Conversations', count: threads.length },
          { id: 'unread', label: 'Unread', count: threads.filter(t => t.unreadCount > 0).length },
          { id: 'urgent', label: 'Urgent', count: threads.filter(t => t.priority === 'urgent').length },
          { id: 'tasks', label: 'Has Tasks', count: threads.filter(t => t.tasks.some(task => task.status === 'pending')).length },
          { id: 'ai', label: 'AI Processed', count: threads.filter(t => t.messages.some(msg => msg.aiProcessed)).length }
        ].map(tab => (
          <Button
            key={tab.id}
            variant={filter === tab.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(tab.id)}
            className={`flex-shrink-0 ${
              filter === tab.id 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-card text-card-foreground border-border hover:bg-accent'
            }`}
          >
            {tab.label}
            {tab.count > 0 && (
              <Badge variant="secondary" className="ml-2 h-5 w-5 p-0 text-xs">
                {tab.count}
              </Badge>
            )}
          </Button>
        ))}
      </div>

      {/* Threads List */}
      <div className="space-y-2">
        {filteredThreads.map(thread => {
          const lastMessage = thread.messages[thread.messages.length - 1];
          const isSelected = selectedThread?.id === thread.id;
          
          return (
            <Card 
              key={thread.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                isSelected ? 'ring-2 ring-primary bg-accent/50' : ''
              } ${thread.unreadCount > 0 ? 'border-l-4 border-l-primary' : ''}`}
              onClick={() => onThreadSelect(thread)}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  {/* Participant Avatar */}
                  <Avatar className="h-10 w-10 flex-shrink-0">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {thread.participants[0]?.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-foreground truncate">
                          {thread.participants.map(p => p.name).join(', ')}
                        </h4>
                        <div className={`w-2 h-2 rounded-full ${getPriorityColor(thread.priority)}`} />
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {lastMessage && (
                          <div className={`${getChannelColor(lastMessage.channelType)}`}>
                            {getChannelIcon(lastMessage.channelType)}
                          </div>
                        )}
                        {thread.unreadCount > 0 && (
                          <Badge variant="default" className="h-5 w-5 p-0 text-xs">
                            {thread.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Message Preview */}
                    {lastMessage && (
                      <p className="text-sm text-muted-foreground truncate mb-2">
                        {lastMessage.content}
                      </p>
                    )}

                    {/* Metadata */}
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3" />
                        <span>{new Date(thread.lastActivity).toLocaleString()}</span>
                        {thread.propertyId && (
                          <>
                            <span>•</span>
                            <span>Property ID: {thread.propertyId.slice(-6)}</span>
                          </>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-1">
                        {thread.tasks.filter(t => t.status === 'pending').length > 0 && (
                          <Badge variant="outline" className="h-5 px-1 text-xs">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            {thread.tasks.filter(t => t.status === 'pending').length}
                          </Badge>
                        )}
                        {thread.messages.some(msg => msg.aiProcessed) && (
                          <Bot className="h-3 w-3 text-primary" />
                        )}
                        {thread.messages.some(msg => msg.sentiment === 'urgent') && (
                          <AlertTriangle className="h-3 w-3 text-red-400" />
                        )}
                      </div>
                    </div>

                    {/* Tags */}
                    {thread.tags.length > 0 && (
                      <div className="flex gap-1 mt-2 flex-wrap">
                        {thread.tags.slice(0, 3).map(tag => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            <Tag className="h-2 w-2 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                        {thread.tags.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{thread.tags.length - 3}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Actions */}
                {isSelected && (
                  <div className="flex gap-2 mt-3 pt-3 border-t border-border">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (lastMessage) onCreateTask(thread.id, lastMessage);
                      }}
                    >
                      <Zap className="h-3 w-3 mr-1" />
                      Create Task
                    </Button>
                    <Button size="sm" variant="outline">
                      <Bot className="h-3 w-3 mr-1" />
                      AI Assist
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredThreads.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No conversations match your filter</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default UnifiedInbox;