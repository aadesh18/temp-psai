
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Move, Trash2, AlertTriangle } from 'lucide-react';

interface EmergencyStep {
  id: string;
  title: string;
  description: string;
  responsibility: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  estimatedTime: string;
  contacts: string[];
}

interface EmergencyStepsListProps {
  steps: EmergencyStep[];
  onDragEnd: (result: any) => void;
  onRemoveStep: (stepId: string) => void;
}

const EmergencyStepsList: React.FC<EmergencyStepsListProps> = ({
  steps,
  onDragEnd,
  onRemoveStep
}) => {
  const priorityColors = {
    low: 'bg-blue-100 text-blue-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800'
  };

  return (
    <Card className="bg-black/95 backdrop-blur-sm border-0 shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Move className="h-5 w-5 text-orange-400" />
          Emergency Response Steps (Drag to Reorder)
        </CardTitle>
      </CardHeader>
      <CardContent>
        {steps.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-gray-500" />
            <p>No steps added yet. Add your first emergency step above.</p>
          </div>
        ) : (
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="steps">
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-3">
                  {steps.map((step, index) => (
                    <Draggable key={step.id} draggableId={step.id} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="p-4 border border-border rounded-lg bg-card hover:bg-muted transition-colors"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <span className="font-bold text-gray-300">#{index + 1}</span>
                                <h3 className="font-semibold text-foreground">{step.title}</h3>
                                <Badge className={priorityColors[step.priority]}>
                                  {step.priority}
                                </Badge>
                                {step.estimatedTime && (
                                  <Badge variant="outline" className="text-gray-300 border-gray-500">{step.estimatedTime}</Badge>
                                )}
                              </div>
                              <p className="text-gray-300 text-sm mb-2">{step.description}</p>
                              {step.responsibility && (
                                <p className="text-xs text-muted-foreground">
                                  <strong>Responsible:</strong> {step.responsibility}
                                </p>
                              )}
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onRemoveStep(step.id)}
                              className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        )}
      </CardContent>
    </Card>
  );
};

export default EmergencyStepsList;
