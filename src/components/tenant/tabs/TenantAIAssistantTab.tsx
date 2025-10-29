import React, { useState, useRef, useEffect } from 'react';
import { TenantProfile } from '@/types/tenant';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Mic, MoreVertical } from 'lucide-react';
import AIQuickActions from '../components/ai/AIQuickActions';
import AIChatMessage, { ChatMessage } from '../components/ai/AIChatMessage';
import AISuggestedPrompts from '../components/ai/AISuggestedPrompts';
import AITypingIndicator from '../components/ai/AITypingIndicator';
import { format } from 'date-fns';

interface TenantAIAssistantTabProps {
  tenantProfile: TenantProfile;
  onNavigate: (destination: string) => void;
}

const TenantAIAssistantTab: React.FC<TenantAIAssistantTabProps> = ({ tenantProfile, onNavigate }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Hi there! 👋 I'm your Beverly Towers AI assistant. How can I help you today?`,
      timestamp: format(new Date(), 'h:mm a'),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [suggestedPrompts, setSuggestedPrompts] = useState<string[]>([
    "What's in my lease?",
    'When is trash day?',
    'Check my requests',
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: format(new Date(), 'h:mm a'),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(text);
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
      updateSuggestedPrompts(text);
    }, 1500);
  };

  const generateAIResponse = (userMessage: string): ChatMessage => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('maintenance') || lowerMessage.includes('issue') || lowerMessage.includes('report')) {
      return {
        id: Date.now().toString(),
        role: 'assistant',
        content: "I can help you report a maintenance issue! I see you already have an active request for a kitchen sink leak (WO-2025-0001) scheduled for today at 3:00 PM with Mike Johnson from ABC Plumbing. Would you like to create a new request or check the status of your current one?",
        timestamp: format(new Date(), 'h:mm a'),
        metadata: {
          suggestedActions: [
            { label: 'New Request', action: 'new_request' },
            { label: 'Check Status', action: 'check_status' },
          ],
        },
      };
    }

    if (lowerMessage.includes('amenity') || lowerMessage.includes('gym') || lowerMessage.includes('pool') || lowerMessage.includes('hours')) {
      return {
        id: Date.now().toString(),
        role: 'assistant',
        content: "Here are the Beverly Towers amenity hours:\n\n🏋️ Fitness Center: 6am-10pm Daily\n🏊 Pool & Spa: 8am-8pm (May-September)\n🏢 Community Room: 24/7 with key card\n💼 Business Center: Mon-Fri 8am-8pm\n\nWould you like to reserve any amenities?",
        timestamp: format(new Date(), 'h:mm a'),
        metadata: {
          suggestedActions: [
            { label: 'Reserve Gym', action: 'reserve_gym' },
            { label: 'Book Community Room', action: 'book_room' },
          ],
        },
      };
    }

    if (lowerMessage.includes('rent') || lowerMessage.includes('pay')) {
      return {
        id: Date.now().toString(),
        role: 'assistant',
        content: "Rent is due on the 1st of each month. You can pay through:\n\n💳 Online Portal: beverlytowers.com/payments\n🏦 Auto-pay: Set up automatic payments\n✉️ Mail: Check to Beverly Towers Management\n\nWould you like help setting up auto-pay?",
        timestamp: format(new Date(), 'h:mm a'),
        metadata: {
          suggestedActions: [
            { label: 'Pay Now', action: 'pay_rent' },
            { label: 'Set Up Auto-Pay', action: 'setup_autopay' },
          ],
        },
      };
    }

    if (lowerMessage.includes('request') || lowerMessage.includes('check') || lowerMessage.includes('status')) {
      return {
        id: Date.now().toString(),
        role: 'assistant',
        content: "You have 1 active maintenance request:\n\n🔧 Kitchen Sink Leak (WO-2025-0001)\nStatus: Scheduled\nTechnician: Mike Johnson (ABC Plumbing)\nScheduled: Today at 3:00 PM\nETA: 12 minutes\n\nMike is currently en route to your unit. You'll receive a notification when he arrives!",
        timestamp: format(new Date(), 'h:mm a'),
        metadata: {
          suggestedActions: [
            { label: 'Track Technician', action: 'track_tech' },
            { label: 'View Details', action: 'view_details' },
          ],
        },
      };
    }

    if (lowerMessage.includes('contact') || lowerMessage.includes('manager') || lowerMessage.includes('call')) {
      return {
        id: Date.now().toString(),
        role: 'assistant',
        content: "Here are your main contacts:\n\n👤 Lisa Anderson - Property Manager\n📞 +1-555-0199\n✉️ lisa@beverlytowers.com\n🕐 Mon-Fri 9am-5pm\n\n📞 Reception Desk: +1-555-0100\n🚨 24/7 Security: +1-555-7328",
        timestamp: format(new Date(), 'h:mm a'),
        metadata: {
          suggestedActions: [
            { label: 'Call Manager', action: 'call_manager' },
            { label: 'Send Message', action: 'send_message' },
          ],
        },
      };
    }

    if (lowerMessage.includes('event') || lowerMessage.includes('community')) {
      return {
        id: Date.now().toString(),
        role: 'assistant',
        content: "Upcoming Beverly Towers events:\n\n🎉 Resident Mixer - This Friday 6pm\n📍 Community Room\n\n🍕 Pizza Night - Next Tuesday 7pm\n📍 Pool Area\n\n🏃 Morning Yoga - Every Wednesday 7am\n📍 Fitness Center\n\nWould you like to RSVP?",
        timestamp: format(new Date(), 'h:mm a'),
      };
    }

    // Default response
    return {
      id: Date.now().toString(),
      role: 'assistant',
      content: "I'm here to help! I can assist you with:\n\n• Reporting maintenance issues\n• Checking amenity hours\n• Viewing your requests\n• Contacting property management\n• Community events\n• Rent payment information\n\nWhat would you like to know?",
      timestamp: format(new Date(), 'h:mm a'),
    };
  };

  const updateSuggestedPrompts = (lastMessage: string) => {
    const lowerMessage = lastMessage.toLowerCase();
    
    if (lowerMessage.includes('maintenance')) {
      setSuggestedPrompts(['Track my request', 'Add photos', 'Update priority']);
    } else if (lowerMessage.includes('amenity')) {
      setSuggestedPrompts(['Book gym time', 'Reserve pool', 'Community room availability']);
    } else {
      setSuggestedPrompts(["What's in my lease?", 'When is trash day?', 'Check my requests']);
    }
  };

  const handleActionClick = (action: string) => {
    switch (action) {
      case 'new_request':
      case 'view_details':
        onNavigate('requests');
        break;
      case 'send_message':
        onNavigate('messages');
        break;
      default:
        handleSendMessage(`I'd like to ${action.replace('_', ' ')}`);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 bg-card border-b border-border p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-white text-lg">🤖</span>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">AI Assistant</h2>
              <p className="text-xs text-muted-foreground">Your property companion</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="text-foreground">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex-shrink-0 p-4 bg-muted/50">
        <AIQuickActions onActionClick={handleSendMessage} />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
        {messages.map((message) => (
          <AIChatMessage key={message.id} message={message} onActionClick={handleActionClick} />
        ))}
        {isTyping && <AITypingIndicator />}
        {!isTyping && suggestedPrompts.length > 0 && (
          <AISuggestedPrompts prompts={suggestedPrompts} onPromptClick={handleSendMessage} />
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex-shrink-0 p-4 bg-card border-t border-border">
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
            placeholder="Type a message..."
            className="flex-1"
          />
          <Button
            variant="ghost"
            size="icon"
          >
            <Mic className="w-5 h-5" />
          </Button>
          <Button
            onClick={() => handleSendMessage(inputValue)}
            className="bg-primary hover:bg-primary/90"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TenantAIAssistantTab;
