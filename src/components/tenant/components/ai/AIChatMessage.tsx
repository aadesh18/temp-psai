import React from 'react';
import { Button } from '@/components/ui/button';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  metadata?: {
    requestId?: string;
    actionTaken?: string;
    suggestedActions?: Array<{ label: string; action: string }>;
  };
}

interface AIChatMessageProps {
  message: ChatMessage;
  onActionClick?: (action: string) => void;
}

const AIChatMessage: React.FC<AIChatMessageProps> = ({ message, onActionClick }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex items-start gap-2 mb-4 ${isUser ? 'flex-row-reverse' : ''}`}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-sm font-semibold">
          AI
        </div>
      )}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[80%]`}>
        <div
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
              : 'bg-white/10 backdrop-blur-lg border border-white/20 text-white'
          } shadow-lg`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        </div>
        {message.metadata?.suggestedActions && message.metadata.suggestedActions.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {message.metadata.suggestedActions.map((action, index) => (
              <Button
                key={index}
                size="sm"
                variant="outline"
                className="bg-white/5 border-white/20 text-white hover:bg-white/10"
                onClick={() => onActionClick?.(action.action)}
              >
                {action.label}
              </Button>
            ))}
          </div>
        )}
        <span className="text-xs text-white/40 mt-1">{message.timestamp}</span>
      </div>
      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center text-white text-sm font-semibold">
          SM
        </div>
      )}
    </div>
  );
};

export default AIChatMessage;
