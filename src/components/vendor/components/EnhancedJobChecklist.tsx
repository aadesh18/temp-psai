import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { 
  CheckSquare, 
  Square, 
  Camera, 
  Clock, 
  AlertTriangle, 
  FileText,
  Star,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { ChecklistItem } from '@/hooks/useEnhancedJobChecklist';
import EnhancedPhotoGallery from './EnhancedPhotoGallery';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

interface EnhancedJobChecklistProps {
  checklist: ChecklistItem[];
  maintenanceRequestId: string;
  onToggleItem: (itemId: string) => void;
  onUpdateNotes: (itemId: string, notes: string) => void;
  onPhotosChange: (itemId: string, photos: any[]) => void;
  isLoadingPhotos?: boolean;
  progressStats: {
    completed: number;
    total: number;
    required: number;
    photoRequirements: {
      total: number;
      completed: number;
    };
    byCategory: Record<string, { completed: number; total: number }>;
  };
}

const EnhancedJobChecklist: React.FC<EnhancedJobChecklistProps> = ({
  checklist,
  maintenanceRequestId,
  onToggleItem,
  onUpdateNotes,
  onPhotosChange,
  isLoadingPhotos,
  progressStats
}) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const startEditingNotes = (itemId: string, currentNotes?: string) => {
    setEditingNotes(itemId);
    setNoteText(currentNotes || '');
  };

  const saveNotes = (itemId: string) => {
    onUpdateNotes(itemId, noteText);
    setEditingNotes(null);
    setNoteText('');
  };

  const cancelEditingNotes = () => {
    setEditingNotes(null);
    setNoteText('');
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'safety': return 'bg-red-100 text-red-800 border-red-200';
      case 'quality': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'documentation': return 'bg-green-100 text-green-800 border-green-200';
      case 'cleanup': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCompletionRate = () => {
    return progressStats.total > 0 ? (progressStats.completed / progressStats.total) * 100 : 0;
  };

  const getPhotoCompletionRate = () => {
    return progressStats.photoRequirements.total > 0 
      ? (progressStats.photoRequirements.completed / progressStats.photoRequirements.total) * 100 
      : 100;
  };

  return (
    <div className="space-y-4">
      {/* Progress Overview */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-gray-900 flex items-center justify-between">
            <span>Job Progress Checklist</span>
            <Badge variant={progressStats.required === 0 ? "default" : "secondary"}>
              {progressStats.completed}/{progressStats.total} Complete
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Overall Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Overall Progress</span>
              <span className="font-medium">{Math.round(getCompletionRate())}%</span>
            </div>
            <Progress value={getCompletionRate()} className="h-2" />
          </div>

          {/* Photo Requirements Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Photo Documentation</span>
              <span className="font-medium">
                {progressStats.photoRequirements.completed}/{progressStats.photoRequirements.total} Complete
              </span>
            </div>
            <Progress value={getPhotoCompletionRate()} className="h-2" />
          </div>

          {/* Category Progress */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            {Object.entries(progressStats.byCategory).map(([category, stats]) => (
              <div key={category} className="flex justify-between">
                <span className="text-gray-600 capitalize">{category}:</span>
                <span className="font-medium">{stats.completed}/{stats.total}</span>
              </div>
            ))}
          </div>

          {progressStats.required > 0 && (
            <div className="flex items-center gap-2 text-sm text-orange-600 bg-orange-50 p-2 rounded">
              <AlertTriangle className="h-4 w-4" />
              <span>{progressStats.required} required items remaining</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Checklist Items */}
      <div className="space-y-3">
        {checklist.map((item) => (
          <Card key={item.id} className="bg-white/95 backdrop-blur-sm">
            <Collapsible>
              <CollapsibleTrigger asChild>
                <CardHeader 
                  className="pb-3 cursor-pointer hover:bg-gray-50/50 transition-colors"
                  onClick={() => toggleExpanded(item.id)}
                >
                  <div className="flex items-start gap-4">
                    {/* Checkbox */}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0 mt-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleItem(item.id);
                      }}
                    >
                      {item.isCompleted ? (
                        <CheckSquare className="h-5 w-5 text-green-600" />
                      ) : (
                        <Square className="h-5 w-5 text-gray-400" />
                      )}
                    </Button>

                    {/* Content */}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className={`font-medium ${item.isCompleted ? 'text-green-600 line-through' : 'text-gray-900'}`}>
                            {item.title}
                            {item.isRequired && <Star className="inline h-3 w-3 text-orange-500 ml-1" />}
                          </h4>
                          <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {/* Category Badge */}
                          <Badge variant="outline" className={`text-xs ${getCategoryColor(item.category)}`}>
                            {item.category}
                          </Badge>
                          
                          {/* Photo Indicator */}
                          {item.requiresPhoto && (
                            <Badge 
                              variant={item.photos && item.photos.length > 0 ? "default" : "secondary"}
                              className="text-xs"
                            >
                              <Camera className="h-3 w-3 mr-1" />
                              {item.photos?.length || 0}
                            </Badge>
                          )}
                          
                          {/* Expand/Collapse */}
                          {expandedItems.has(item.id) ? (
                            <ChevronUp className="h-4 w-4 text-gray-400" />
                          ) : (
                            <ChevronDown className="h-4 w-4 text-gray-400" />
                          )}
                        </div>
                      </div>
                      
                      {/* Time stamp */}
                      {item.completedAt && (
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Clock className="h-3 w-3" />
                          <span>Completed: {new Date(item.completedAt).toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </CardHeader>
              </CollapsibleTrigger>

              <CollapsibleContent>
                <CardContent className="pt-0 pl-12 space-y-4">
                  {/* Photo Gallery */}
                  {item.requiresPhoto && (
                    <div>
                      <EnhancedPhotoGallery
                        maintenanceRequestId={maintenanceRequestId}
                        checklistItemId={item.id}
                        category={item.category as any}
                        title={`${item.title} Photos`}
                        onPhotosChange={(photos) => onPhotosChange(item.id, photos)}
                      />
                    </div>
                  )}

                  {/* Notes Section */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h5 className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        Notes
                      </h5>
                      {!editingNotes && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => startEditingNotes(item.id, item.notes)}
                        >
                          {item.notes ? 'Edit Notes' : 'Add Notes'}
                        </Button>
                      )}
                    </div>

                    {editingNotes === item.id ? (
                      <div className="space-y-2">
                        <Textarea
                          value={noteText}
                          onChange={(e) => setNoteText(e.target.value)}
                          placeholder="Add notes about this checklist item..."
                          rows={3}
                        />
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => saveNotes(item.id)}>
                            Save Notes
                          </Button>
                          <Button size="sm" variant="outline" onClick={cancelEditingNotes}>
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-gray-50 rounded-lg p-3 text-sm">
                        {item.notes || (
                          <span className="text-gray-500 italic">No notes added</span>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EnhancedJobChecklist;