
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, Send, Paperclip, Bot, CheckCheck, Clock, Star } from 'lucide-react';

const MessageThread = () => {
  const { threadId } = useParams();
  const navigate = useNavigate();
  const [newMessage, setNewMessage] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState('Thank you for reporting this issue. I\'ve escalated this to our emergency maintenance team. They will contact you within 15 minutes.');

  const thread = {
    id: threadId,
    subject: 'Urgent: Water leak in Unit 204',
    participants: ['Sarah Johnson (Tenant)', 'You (Manager)', 'Emergency Team'],
    priority: 'urgent',
    status: 'active',
    messages: [
      {
        id: '1',
        sender: 'Sarah Johnson',
        senderRole: 'tenant',
        content: 'There is water leaking from the ceiling in my bathroom. This needs immediate attention as it\'s getting worse. The water is dripping onto my floor and I\'m worried about damage.',
        timestamp: '2 minutes ago',
        status: 'delivered',
        attachments: ['bathroom-leak.jpg', 'ceiling-damage.jpg']
      },
      {
        id: '2',
        sender: 'You',
        senderRole: 'manager',
        content: 'Thank you for reporting this immediately. I\'ve escalated this to our emergency maintenance team. Someone will contact you within 15 minutes.',
        timestamp: '1 minute ago',
        status: 'read',
        aiGenerated: true
      }
    ]
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Send message logic here
      setNewMessage('');
    }
  };

  const useAiSuggestion = () => {
    setNewMessage(aiSuggestion);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/communications')}
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-white">{thread.subject}</h1>
            <p className="text-blue-100">Thread ID: {thread.id}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Badge className="bg-red-500 text-white">
            {thread.priority}
          </Badge>
          <Badge variant="outline" className="bg-white/10 border-white/20 text-white">
            {thread.status}
          </Badge>
        </div>
      </div>

      {/* Thread Info */}
      <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-white">Participants</h3>
              <p className="text-sm text-gray-300">{thread.participants.join(', ')}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="outline" className="bg-gray-700/50 border-gray-600 text-white hover:bg-gray-600">
                Add Participant
              </Button>
              <Button size="sm" variant="outline" className="bg-gray-700/50 border-gray-600 text-white hover:bg-gray-600">
                <Star className="h-4 w-4" />
                Priority
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Messages */}
      <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
        <CardContent className="p-0">
          <div className="max-h-96 overflow-y-auto">
            {thread.messages.map((message, index) => (
              <div
                key={message.id}
                className={`p-6 ${index !== thread.messages.length - 1 ? 'border-b border-gray-700' : ''}`}
              >
                <div className="flex items-start space-x-4">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-gray-700 text-white">
                      {message.sender.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-semibold text-white">{message.sender}</h4>
                        <Badge variant="outline" className="text-xs bg-gray-700/50 border-gray-600 text-gray-300">
                          {message.senderRole}
                        </Badge>
                        {message.aiGenerated && (
                          <Badge className="bg-purple-500/20 text-purple-300 text-xs border-purple-500/30">
                            <Bot className="h-3 w-3 mr-1" />
                            AI-Enhanced
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-gray-400">
                        <span>{message.timestamp}</span>
                        {message.status === 'read' ? (
                          <CheckCheck className="h-4 w-4 text-blue-400" />
                        ) : (
                          <Clock className="h-4 w-4 text-gray-500" />
                        )}
                      </div>
                    </div>
                    
                    <p className="text-gray-300 mb-3">{message.content}</p>
                    
                    {message.attachments && (
                      <div className="flex flex-wrap gap-2">
                        {message.attachments.map((attachment, idx) => (
                          <Badge key={idx} variant="outline" className="bg-gray-700/50 border-gray-600 text-gray-300">
                            <Paperclip className="h-3 w-3 mr-1" />
                            {attachment}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Suggestion */}
      <Card className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-500/30 backdrop-blur-xl">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center text-white">
            <Bot className="h-4 w-4 mr-2 text-purple-400" />
            AI Suggested Response
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-300 mb-3">{aiSuggestion}</p>
          <Button size="sm" onClick={useAiSuggestion} className="bg-purple-600 hover:bg-purple-700">
            Use This Response
          </Button>
        </CardContent>
      </Card>

      {/* Message Composer */}
      <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
        <CardContent className="p-6">
          <div className="space-y-4">
            <Textarea
              placeholder="Type your message... (AI will analyze tone and suggest improvements)"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              className="min-h-24 bg-gray-700/50 border-gray-600 text-white placeholder:text-gray-400"
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" className="bg-gray-700/50 border-gray-600 text-white hover:bg-gray-600">
                  <Paperclip className="h-4 w-4 mr-2" />
                  Attach
                </Button>
                <Button variant="outline" size="sm" className="bg-gray-700/50 border-gray-600 text-white hover:bg-gray-600">
                  <Bot className="h-4 w-4 mr-2" />
                  AI Tone
                </Button>
              </div>
              <Button onClick={handleSendMessage} className="bg-blue-600 hover:bg-blue-700">
                <Send className="h-4 w-4 mr-2" />
                Send
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MessageThread;
