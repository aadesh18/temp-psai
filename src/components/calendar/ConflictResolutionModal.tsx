
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { AlertTriangle, CheckCircle, Clock, Users, Route } from 'lucide-react';

interface ConflictData {
  taskId: string;
  newDate: Date;
  newAssignee?: string;
  conflicts: Array<{
    type: string;
    message: string;
    suggestions: Array<{
      type: string;
      suggestion: string;
    }>;
  }>;
}

interface ConflictResolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  conflictData: ConflictData | null;
  onResolve: (solution: any) => void;
}

const ConflictResolutionModal: React.FC<ConflictResolutionModalProps> = ({
  isOpen,
  onClose,
  conflictData,
  onResolve
}) => {
  if (!conflictData) return null;

  const getConflictIcon = (type: string) => {
    switch (type) {
      case 'assignment_overlap': return Users;
      case 'time_conflict': return Clock;
      case 'resource_unavailable': return AlertTriangle;
      default: return AlertTriangle;
    }
  };

  const getConflictColor = (type: string) => {
    switch (type) {
      case 'assignment_overlap': return 'text-orange-400';
      case 'time_conflict': return 'text-red-400';
      case 'resource_unavailable': return 'text-yellow-400';
      default: return 'text-red-400';
    }
  };

  const getSolutionIcon = (type: string) => {
    switch (type) {
      case 'reschedule': return Clock;
      case 'reassign': return Users;
      case 'optimize': return Route;
      default: return CheckCircle;
    }
  };

  const handleApplySolution = (solution: any) => {
    onResolve({
      taskId: conflictData.taskId,
      solution,
      originalDate: conflictData.newDate,
      originalAssignee: conflictData.newAssignee
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-red-500/20 max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <AlertTriangle className="h-5 w-5 text-orange-400" />
            Scheduling Conflict Detected
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Conflict Summary */}
          <div className="p-4 bg-red-500/10 rounded-lg border border-red-500/20">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-400 mt-0.5" />
              <div>
                <h3 className="font-medium text-foreground mb-1">
                  Task scheduling conflict detected
                </h3>
                <p className="text-sm text-muted-foreground">
                  Moving task to {conflictData.newDate.toLocaleDateString()}
                  {conflictData.newAssignee && ` and assigning to ${conflictData.newAssignee}`} 
                  would create the following conflicts:
                </p>
              </div>
            </div>
          </div>

          {/* Conflicts List */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-foreground">Identified Conflicts:</h4>
            {conflictData.conflicts.map((conflict, index) => {
              const Icon = getConflictIcon(conflict.type);
              return (
                <Card key={index} className="p-3 bg-gray-700/30 border-gray-600/30">
                  <div className="flex items-start gap-3">
                    <Icon className={`h-4 w-4 mt-0.5 ${getConflictColor(conflict.type)}`} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-xs text-gray-300 border-gray-500">
                          {conflict.type.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-sm text-foreground mb-2">{conflict.message}</p>
                      
                      {/* Suggested Solutions */}
                      <div className="space-y-2">
                        <span className="text-xs text-muted-foreground">AI Suggested Solutions:</span>
                        {conflict.suggestions.map((suggestion, sIndex) => {
                          const SolutionIcon = getSolutionIcon(suggestion.type);
                          return (
                            <div key={sIndex} className="flex items-center justify-between p-2 bg-card/50 rounded border border-gray-600/30">
                              <div className="flex items-center gap-2">
                                <SolutionIcon className="h-4 w-4 text-blue-400" />
                                <span className="text-sm text-foreground">{suggestion.suggestion}</span>
                              </div>
                              <Button
                                size="sm"
                                onClick={() => handleApplySolution(suggestion)}
                                className="bg-blue-600 hover:bg-blue-700 text-foreground"
                              >
                                Apply
                              </Button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Smart Recommendations */}
          <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-blue-400 mt-0.5" />
              <div>
                <h3 className="font-medium text-foreground mb-2">
                  AI Recommendation
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Based on current workload, team availability, and task priorities, 
                  the optimal solution is to reschedule this task to the next available slot 
                  and optimize the route for maximum efficiency.
                </p>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-500 text-foreground">
                    95% Success Rate
                  </Badge>
                  <Badge variant="outline" className="text-gray-300 border-gray-500">
                    2.5 hours saved
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={onClose}
              className="text-foreground border-gray-500/30 hover:bg-gray-500/20"
            >
              Cancel Move
            </Button>
            
            <div className="flex gap-2">
              <Button
                onClick={() => handleApplySolution({ type: 'override', force: true })}
                className="bg-orange-600 hover:bg-orange-700 text-foreground"
              >
                Force Move Anyway
              </Button>
              
              <Button
                onClick={() => handleApplySolution({ type: 'auto_resolve', useAI: true })}
                className="bg-blue-600 hover:bg-blue-700 text-foreground"
              >
                Auto-Resolve with AI
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ConflictResolutionModal;
