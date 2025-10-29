import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Brain, RefreshCw, Edit, Check, X, Loader2 } from 'lucide-react';

interface AIAssistantPanelProps {
  summary: string;
  isGenerating: boolean;
  onRegenerate: () => void;
  onEdit: (summary: string) => void;
}

const AIAssistantPanel: React.FC<AIAssistantPanelProps> = ({
  summary,
  isGenerating,
  onRegenerate,
  onEdit
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedSummary, setEditedSummary] = useState(summary);

  const handleSaveEdit = () => {
    onEdit(editedSummary);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedSummary(summary);
    setIsEditing(false);
  };

  React.useEffect(() => {
    setEditedSummary(summary);
  }, [summary]);

  return (
    <Card className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 backdrop-blur-sm border-blue-500/20">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Brain className="h-5 w-5 text-blue-400" />
          AI Job Summary Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isGenerating ? (
          <div className="flex items-center justify-center py-8">
            <div className="text-center">
              <Loader2 className="h-8 w-8 animate-spin text-blue-400 mx-auto mb-2" />
              <p className="text-white/80 text-sm">Analyzing job data and generating summary...</p>
            </div>
          </div>
        ) : (
          <>
            {isEditing ? (
              <div className="space-y-3">
                <Textarea
                  value={editedSummary}
                  onChange={(e) => setEditedSummary(e.target.value)}
                  className="bg-white/5 border-white/20 text-white placeholder-white/50 min-h-[150px]"
                  placeholder="Edit the AI-generated summary..."
                />
                <div className="flex gap-2">
                  <Button
                    onClick={handleSaveEdit}
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Check className="h-4 w-4 mr-1" />
                    Save
                  </Button>
                  <Button
                    onClick={handleCancelEdit}
                    variant="outline"
                    size="sm"
                    className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="bg-white/5 rounded-lg p-4 min-h-[150px]">
                  {summary ? (
                    <p className="text-white/90 text-sm whitespace-pre-wrap">{summary}</p>
                  ) : (
                    <p className="text-white/50 text-sm italic">
                      AI summary will appear here once generated...
                    </p>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Button
                    onClick={onRegenerate}
                    variant="outline"
                    size="sm"
                    disabled={isGenerating}
                    className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    <RefreshCw className={`h-4 w-4 mr-1 ${isGenerating ? 'animate-spin' : ''}`} />
                    Regenerate
                  </Button>
                  <Button
                    onClick={() => setIsEditing(true)}
                    variant="outline"
                    size="sm"
                    disabled={!summary || isGenerating}
                    className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    <Edit className="h-4 w-4 mr-1" />
                    Edit
                  </Button>
                </div>
              </div>
            )}
            
            {summary && !isEditing && (
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                <p className="text-green-200 text-xs">
                  ✓ AI summary ready - This will be included in your job completion report
                </p>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default AIAssistantPanel;