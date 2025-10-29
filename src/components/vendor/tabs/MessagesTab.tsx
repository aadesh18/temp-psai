import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  MessageSquare, 
  AlertTriangle,
  Bell,
  Phone,
  Mail,
  Clock,
  Plus,
  Users,
  Wrench
} from 'lucide-react';
import { useEnhancedCommunications } from '@/hooks/useEnhancedCommunications';
import { useAuth } from '@/context/AuthContext';
import { mockCommunicationThreads } from '@/data/vendorshield-mock-data';

const MessagesTab: React.FC = () => {
  const { user } = useAuth();
  const { threads: realThreads, loading, createThread } = useEnhancedCommunications();
  
  // Use mock data for investor presentation if no real threads
  const threads = realThreads.length > 0 ? realThreads : mockCommunicationThreads.map(thread => ({
    id: thread.id,
    subject: thread.subject,
    thread_type: thread.priority === 'urgent' ? 'emergency' : 'work_order',
    last_message_at: thread.createdAt,
    unread_count: thread.unreadCount,
    messages: [{
      content: thread.lastMessage,
      created_at: thread.createdAt
    }]
  }));
  
  const totalUnread = threads.reduce((sum, thread) => sum + (thread.unread_count || 0), 0);
  
  // Mock legacy messages for demo
  const legacyMessages = [
    {
      id: '1',
      type: 'emergency',
      title: 'Emergency Alert: Water Leak',
      content: 'Urgent attention needed at Sunset Gardens Apt 3A',
      timestamp: '2 minutes ago',
      from: 'Dispatch Center',
      unread: true
    },
    {
      id: '2',
      type: 'system',
      title: 'Job Update',
      content: 'Your HVAC repair at Downtown Lofts has been rescheduled',
      timestamp: '1 hour ago',
      from: 'System',
      unread: true
    },
    {
      id: '3',
      type: 'chat',
      title: 'Property Manager - Sarah Chen',
      content: 'Thanks for the quick response on the plumbing issue!',
      timestamp: '2 hours ago',
      from: 'Sarah Chen',
      unread: false
    },
    {
      id: '4',
      type: 'notification',
      title: 'Daily Summary',
      content: 'You completed 3 of 4 scheduled jobs today',
      timestamp: '3 hours ago',
      from: 'System',
      unread: false
    }
  ];

  const getMessageIcon = (type: string) => {
    switch (type) {
      case 'emergency': return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'chat': return <MessageSquare className="h-5 w-5 text-blue-500" />;
      case 'system': return <Bell className="h-5 w-5 text-orange-500" />;
      default: return <Bell className="h-5 w-5 text-white" />;
    }
  };

  const getMessageBg = (type: string, unread: boolean) => {
    if (!unread) return 'bg-black/90 border-white/20 text-white';
    switch (type) {
      case 'emergency': return 'bg-black/90 border-l-4 border-l-red-500 border-white/20 text-white';
      case 'chat': return 'bg-black/90 border-l-4 border-l-blue-500 border-white/20 text-white';
      case 'system': return 'bg-black/90 border-l-4 border-l-orange-500 border-white/20 text-white';
      default: return 'bg-black/90 border-white/20 text-white';
    }
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between bg-white/20 backdrop-blur-sm rounded-lg p-4 mb-2">
        <h2 className="text-xl font-bold text-white">Messages</h2>
        <div className="flex items-center gap-2">
          {totalUnread > 0 && (
            <Badge variant="secondary" className="bg-red-500 text-white">
              {totalUnread} unread
            </Badge>
          )}
          <Button 
            size="sm" 
            className="bg-white/90 text-gray-900 hover:bg-white"
            onClick={() => {
              // TODO: Open create thread modal
              console.log('Create new message thread');
            }}
          >
            <Plus className="h-4 w-4 mr-1" />
            New
          </Button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button className="bg-white/90 text-gray-900 border-white/20 hover:bg-white shadow-sm">
          <Phone className="h-4 w-4 mr-2" />
          Call Dispatch
        </Button>
        <Button className="bg-white/90 text-gray-900 border-white/20 hover:bg-white shadow-sm">
          <Mail className="h-4 w-4 mr-2" />
          Email Support
        </Button>
      </div>

      {/* Enhanced Communication Threads */}
      {threads.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <Users className="h-5 w-5" />
            Active Conversations ({threads.length})
          </h3>
          {threads.slice(0, 3).map((thread) => {
            const lastMessage = thread.messages?.[thread.messages.length - 1];
            const hasUnread = (thread.unread_count || 0) > 0;
            
            return (
              <Card key={thread.id} className={`${hasUnread ? 'bg-black/90 border-l-4 border-l-red-500 border-white/20' : 'bg-black/90 border-white/20'} backdrop-blur-sm`}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-800/60 rounded-xl border border-gray-700/50">
                      {thread.thread_type === 'work_order' ? <Wrench className="h-4 w-4 text-blue-400" /> :
                       thread.thread_type === 'emergency' ? <AlertTriangle className="h-4 w-4 text-red-400" /> :
                       <MessageSquare className="h-4 w-4 text-white" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className={`font-medium truncate text-white ${hasUnread ? 'font-semibold' : ''}`}>
                          {thread.subject}
                        </h4>
                        {hasUnread && (
                          <div className="h-2 w-2 bg-red-500 rounded-full flex-shrink-0"></div>
                        )}
                      </div>
                      {lastMessage && (
                        <p className="text-sm text-white/70 line-clamp-2 mb-2">
                          {lastMessage.content}
                        </p>
                      )}
                      <div className="flex items-center gap-2 text-xs text-white/70">
                        <Clock className="h-3 w-3" />
                        <span>{new Date(thread.last_message_at).toLocaleString()}</span>
                        <span>•</span>
                        <span className="capitalize">{thread.thread_type.replace('_', ' ')}</span>
                        {hasUnread && (
                          <>
                            <span>•</span>
                            <span className="text-red-400">{thread.unread_count} unread</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
          
          {threads.length > 3 && (
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full border-white/20 text-white hover:bg-white/10"
            >
              View All {threads.length} Conversations
            </Button>
          )}
        </div>
      )}

      {/* Legacy Messages */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Bell className="h-5 w-5" />
          System Notifications
        </h3>
        {legacyMessages.map((message) => (
          <Card key={message.id} className={`${getMessageBg(message.type, message.unread)} backdrop-blur-sm`}>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                {getMessageIcon(message.type)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className={`font-medium truncate text-white ${message.unread ? 'font-semibold' : ''}`}>
                      {message.title}
                    </h4>
                    {message.unread && (
                      <div className="h-2 w-2 bg-red-500 rounded-full flex-shrink-0"></div>
                    )}
                  </div>
                  <p className="text-sm text-white/70 line-clamp-2 mb-2">
                    {message.content}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-white/70">
                    <Clock className="h-3 w-3" />
                    <span>{message.timestamp}</span>
                    <span>•</span>
                    <span>{message.from}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Emergency Contact */}
      <Card className="bg-red-600 text-white border-0">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-6 w-6" />
            <div className="flex-1">
              <h4 className="font-semibold">Emergency Hotline</h4>
              <p className="text-sm opacity-90">24/7 Emergency Support</p>
            </div>
            <Button 
              size="sm" 
              className="bg-white text-red-600 hover:bg-red-50"
              onClick={() => window.open('tel:+1-800-EMERGENCY')}
            >
              Call Now
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MessagesTab;