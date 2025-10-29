import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';
import { ChecklistItem } from '@/hooks/useJobChecklist';
import ChecklistItemComponent from './ChecklistItem';
import CategoryFilter from './CategoryFilter';

interface FullPageChecklistProps {
  filteredChecklist: ChecklistItem[];
  activeCategory: string;
  progressStats: {
    total: number;
    completed: number;
    byCategory: Record<string, { total: number; completed: number }>;
  };
  isListening: boolean;
  onBack: () => void;
  onCategoryChange: (category: string) => void;
  onToggleItem: (itemId: string) => void;
  onPhotoCapture: (itemId: string) => void;
  onUpdateNotes: (itemId: string, notes: string) => void;
  onStartVoiceRecognition: () => void;
  getCategoryColor: (category: string) => string;
}

const FullPageChecklist: React.FC<FullPageChecklistProps> = ({
  filteredChecklist,
  activeCategory,
  progressStats,
  isListening,
  onBack,
  onCategoryChange,
  onToggleItem,
  onPhotoCapture,
  onUpdateNotes,
  onStartVoiceRecognition,
  getCategoryColor
}) => {
  return (
    <div className="flex flex-col h-full">
      {/* Full-Page Header */}
      <div className="p-4 bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="flex items-center justify-between mb-4">
          <Button
            onClick={onBack}
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Tabs
          </Button>
          <h2 className="text-white font-semibold text-lg">Job Checklist</h2>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-500/20 text-green-200 border-green-500/30">
              {progressStats.completed}/{progressStats.total}
            </Badge>
          </div>
        </div>
        
        {/* Category Filter */}
        <CategoryFilter
          activeCategory={activeCategory}
          progressStats={progressStats}
          onCategoryChange={onCategoryChange}
          getCategoryColor={getCategoryColor}
        />
      </div>

      {/* Full-Page Checklist Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {filteredChecklist.map((item, index) => (
          <ChecklistItemComponent
            key={item.id}
            item={item}
            index={index}
            isListening={isListening}
            onToggle={onToggleItem}
            onPhotoCapture={onPhotoCapture}
            onUpdateNotes={onUpdateNotes}
            onStartVoiceRecognition={onStartVoiceRecognition}
            getCategoryColor={getCategoryColor}
          />
        ))}
      </div>
    </div>
  );
};

export default FullPageChecklist;