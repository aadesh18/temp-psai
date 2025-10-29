import React from 'react';

const AITypingIndicator = () => {
  return (
    <div className="flex items-start gap-2 mb-4">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-sm font-semibold">
        AI
      </div>
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl px-4 py-3 shadow-lg">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-2 h-2 rounded-full bg-white/60 animate-bounce"></div>
        </div>
      </div>
    </div>
  );
};

export default AITypingIndicator;
