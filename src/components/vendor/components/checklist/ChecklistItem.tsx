import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { 
  CheckCircle, 
  Circle, 
  Camera,
  AlertTriangle,
  Mic,
  MicOff 
} from 'lucide-react';
import { ChecklistItem as ChecklistItemType } from '@/hooks/useJobChecklist';

interface ChecklistItemProps {
  item: ChecklistItemType;
  index: number;
  isListening: boolean;
  onToggle: (itemId: string) => void;
  onPhotoCapture: (itemId: string) => void;
  onUpdateNotes: (itemId: string, notes: string) => void;
  onStartVoiceRecognition: () => void;
  getCategoryColor: (category: string) => string;
}

const ChecklistItemComponent: React.FC<ChecklistItemProps> = ({
  item,
  index,
  isListening,
  onToggle,
  onPhotoCapture,
  onUpdateNotes,
  onStartVoiceRecognition,
  getCategoryColor
}) => {
  return (
    <Card className="bg-white/10 backdrop-blur-sm border-white/20">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <button
            onClick={() => onToggle(item.id)}
            className="mt-1 flex-shrink-0"
          >
            {item.isCompleted ? (
              <CheckCircle className="h-6 w-6 text-green-400" />
            ) : (
              <Circle className="h-6 w-6 text-white/40" />
            )}
          </button>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className={`font-medium ${item.isCompleted ? 'text-white/70 line-through' : 'text-white'}`}>
                {index + 1}. {item.title}
              </h3>
              <Badge variant="outline" className={getCategoryColor(item.category)}>
                {item.category}
              </Badge>
              {item.isRequired && (
                <AlertTriangle className="h-4 w-4 text-orange-400" />
              )}
            </div>
            
            <p className="text-white/80 text-sm mb-3">{item.description}</p>
            
            {item.requiresPhoto && (
              <div className="mb-3 flex gap-2">
                <Button
                  onClick={() => onPhotoCapture(item.id)}
                  variant="outline"
                  size="sm"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  {item.photoUrls?.length ? `${item.photoUrls.length} Photos` : 'Capture Photo'}
                </Button>
                {item.photoUrls?.length ? (
                  <Badge variant="outline" className="bg-green-500/20 text-green-200 border-green-500/30">
                    ✓ Photos Added
                  </Badge>
                ) : null}
              </div>
            )}
            
            <div className="flex gap-2">
              <Textarea
                placeholder="Add notes (optional)..."
                value={item.notes || ''}
                onChange={(e) => onUpdateNotes(item.id, e.target.value)}
                className="bg-white/5 border-white/20 text-white placeholder-white/50 text-sm flex-1"
                rows={2}
              />
              <Button
                onClick={onStartVoiceRecognition}
                size="sm"
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20 px-3"
              >
                {isListening ? (
                  <MicOff className="h-4 w-4 text-red-400" />
                ) : (
                  <Mic className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChecklistItemComponent;