import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Clock, CheckCheck, Eye, MessageCircle, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: string;
  sender: string;
  senderRole: 'tenant' | 'manager' | 'vendor' | 'maintenance';
  subject: string;
  preview: string;
  timestamp: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'delivered' | 'read' | 'acknowledged' | 'responded';
  aiInsight?: string;
  responseTime?: string;
  threadId: string;
  unread: boolean;
}

interface MessageListProps {
  searchQuery: string;
  filter: string;
}

const MessageList = ({ searchQuery, filter }: MessageListProps) => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'Sarah Johnson',
      senderRole: 'tenant',
      subject: 'Urgent: Water leak in Unit 204',
      preview: 'There is water leaking from the ceiling in my bathroom. This needs immediate attention as it\'s getting worse.',
      timestamp: '2 minutes ago',
      priority: 'urgent',
      status: 'delivered',
      aiInsight: 'Emergency response needed - water damage risk',
      responseTime: 'Needs response in 15 minutes',
      threadId: 'thread-1',
      unread: true
    },
    {
      id: '2',
      sender: 'Mike\'s Plumbing',
      senderRole: 'vendor',
      subject: 'Work Order Update - Unit 105',
      preview: 'Completed the sink repair in Unit 105. Photos attached. Please confirm completion in system.',
      timestamp: '15 minutes ago',
      priority: 'medium',
      status: 'read',
      aiInsight: 'Requires acknowledgment and quality review',
      threadId: 'thread-2',
      unread: false
    },
    {
      id: '3',
      sender: 'David Chen',
      senderRole: 'tenant',
      subject: 'Maintenance Request - HVAC Issue',
      preview: 'The air conditioning in my unit isn\'t working properly. It\'s making strange noises.',
      timestamp: '1 hour ago',
      priority: 'high',
      status: 'acknowledged',
      aiInsight: 'HVAC specialist recommended',
      threadId: 'thread-3',
      unread: true
    },
    {
      id: '4',
      sender: 'Elite Maintenance',
      senderRole: 'maintenance',
      subject: 'Weekly Inspection Report',
      preview: 'Completed weekly inspections for Building A. Found minor issues in common areas.',
      timestamp: '2 hours ago',
      priority: 'low',
      status: 'responded',
      threadId: 'thread-4',
      unread: false
    }
  ]);

  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         message.preview.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         message.sender.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filter === 'all' || 
                         (filter === 'unread' && message.unread) ||
                         (filter === 'urgent' && message.priority === 'urgent') ||
                         (filter === 'tenants' && message.senderRole === 'tenant') ||
                         (filter === 'vendors' && message.senderRole === 'vendor');
    
    return matchesSearch && matchesFilter;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-yellow-500 text-black';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <MessageCircle className="h-4 w-4 text-gray-400" />;
      case 'read': return <Eye className="h-4 w-4 text-blue-500" />;
      case 'acknowledged': return <CheckCheck className="h-4 w-4 text-green-500" />;
      case 'responded': return <CheckCheck className="h-4 w-4 text-green-600" />;
      default: return <MessageCircle className="h-4 w-4 text-gray-400" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'tenant': return 'bg-blue-900/30 text-blue-300 border-blue-500/50';
      case 'manager': return 'bg-purple-900/30 text-purple-300 border-purple-500/50';
      case 'vendor': return 'bg-green-900/30 text-green-300 border-green-500/50';
      case 'maintenance': return 'bg-orange-900/30 text-orange-300 border-orange-500/50';
      default: return 'bg-gray-900/30 text-gray-300 border-gray-500/50';
    }
  };

  return (
    <Card className="shadow-3d hover:shadow-3d-hover">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-white">
          <span>Messages ({filteredMessages.length})</span>
          <Badge variant="outline" className="bg-blue-900/30 text-blue-300 border-blue-500/50">
            AI-Enhanced
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="space-y-0">
          {filteredMessages.map((message) => (
            <div
              key={message.id}
              onClick={() => navigate(`/communications/thread/${message.threadId}`)}
              className={`p-6 border-b border-gray-700 hover:bg-gray-800/50 cursor-pointer transition-all duration-200 ${
                message.unread ? 'bg-red-900/10 border-l-4 border-l-red-500' : ''
              }`}
            >
              <div className="flex items-start space-x-4">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className={`${getRoleColor(message.senderRole)} border`}>
                    {message.sender.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-semibold text-white">{message.sender}</h4>
                      <Badge variant="outline" className={getRoleColor(message.senderRole)}>
                        {message.senderRole}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getPriorityColor(message.priority)}>
                        {message.priority}
                      </Badge>
                      {getStatusIcon(message.status)}
                    </div>
                  </div>
                  
                  <h5 className="font-medium text-gray-200 mb-2">{message.subject}</h5>
                  <p className="text-sm text-gray-400 line-clamp-2 mb-3">{message.preview}</p>
                  
                  {message.aiInsight && (
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-red-400" />
                      <span className="text-sm text-red-300 font-medium">{message.aiInsight}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{message.timestamp}</span>
                    </div>
                    {message.responseTime && (
                      <span className="text-red-400 font-medium">{message.responseTime}</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default MessageList;
