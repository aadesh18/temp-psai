import React from 'react';
import { Button } from '@/components/ui/button';
import { Lightbulb } from 'lucide-react';

interface AISuggestedPromptsProps {
  prompts: string[];
  onPromptClick: (prompt: string) => void;
}

const AISuggestedPrompts: React.FC<AISuggestedPromptsProps> = ({ prompts, onPromptClick }) => {
  if (prompts.length === 0) return null;

  return (
    <div className="mb-4 space-y-2">
      <div className="flex items-center gap-2 text-white/60 text-xs">
        <Lightbulb className="w-3 h-3" />
        <span>Suggested prompts:</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {prompts.map((prompt, index) => (
          <Button
            key={index}
            size="sm"
            variant="outline"
            className="bg-white/5 border-white/20 text-white hover:bg-white/10 text-xs"
            onClick={() => onPromptClick(prompt)}
          >
            {prompt}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default AISuggestedPrompts;
