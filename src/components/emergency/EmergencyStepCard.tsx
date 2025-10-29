
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Users, 
  Timer,
  Zap,
  Brain,
  Camera,
  FileText
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { EmergencyStep } from './types';

interface EmergencyStepCardProps {
  step: EmergencyStep;
  index: number;
  onStepAction: (stepId: string, action: string) => void;
}

const EmergencyStepCard: React.FC<EmergencyStepCardProps> = ({
  step,
  index,
  onStepAction
}) => {
  const { toast } = useToast();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'in-progress': return <Timer className="h-5 w-5 text-blue-600 animate-pulse" />;
      case 'blocked': return <AlertTriangle className="h-5 w-5 text-red-600" />;
      default: return <Clock className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getAutomationBadge = (level: string) => {
    switch (level) {
      case 'automated': return <Badge className="bg-green-100 dark:bg-green-900 text-gray-900 dark:text-gray-100 border-green-200 dark:border-green-800">Fully Automated</Badge>;
      case 'assisted': return <Badge className="bg-blue-100 dark:bg-blue-900 text-gray-900 dark:text-gray-100 border-blue-200 dark:border-blue-800">AI Assisted</Badge>;
      case 'manual': return <Badge className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-200 dark:border-gray-700">Manual</Badge>;
      default: return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800';
      case 'in-progress': return 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800';
      case 'blocked': return 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800';
      default: return 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700';
    }
  };

  return (
    <Card className={`${getStatusColor(step.status)} transition-all duration-300 hover:shadow-lg`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4 flex-1">
            <div className="flex flex-col items-center gap-2">
              {getStatusIcon(step.status)}
              <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                Step {index + 1}
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100">{step.title}</h3>
                {step.criticalPath && (
                  <Badge className="bg-red-100 dark:bg-red-900 text-gray-900 dark:text-gray-100 border-red-200 dark:border-red-800">Critical Path</Badge>
                )}
                {getAutomationBadge(step.automationLevel)}
                {step.insuranceRelevant && (
                  <Badge className="bg-purple-100 dark:bg-purple-900 text-gray-900 dark:text-gray-100 border-purple-200 dark:border-purple-800">Insurance Auto-Doc</Badge>
                )}
              </div>

              <p className="text-gray-900 dark:text-gray-100 mb-4">{step.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Assigned to:</span>
                    <span className="text-sm text-gray-900 dark:text-gray-100">{step.assignedTo}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500 dark:text-gray-400" />
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">Time:</span>
                    <span className="text-sm text-gray-900 dark:text-gray-100">
                      {step.actualTime || step.estimatedTime}
                      {step.actualTime && step.actualTime !== step.estimatedTime && (
                        <span className="text-green-600 dark:text-green-400 ml-1">(under estimate!)</span>
                      )}
                    </span>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-semibold mb-2 flex items-center gap-1 text-gray-900 dark:text-gray-100">
                    <Brain className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                    AI Actions & Insights:
                  </h4>
                  <ul className="text-sm text-gray-900 dark:text-gray-100 space-y-1">
                    {step.aiSuggestions.map((suggestion, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle className="h-3 w-3 text-green-600 dark:text-green-400 flex-shrink-0" />
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {step.documentation.length > 0 && (
                <div className="bg-white/50 dark:bg-gray-800/50 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h4 className="text-sm font-semibold mb-2 flex items-center gap-1 text-gray-900 dark:text-gray-100">
                    <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    Auto-Generated Documentation:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {step.documentation.map((doc, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600">
                        <Camera className="h-3 w-3 mr-1" />
                        {doc}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex flex-col gap-2 ml-4">
            {step.status === 'pending' && (
              <Button 
                size="sm"
                onClick={() => onStepAction(step.id, 'start')}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Zap className="h-4 w-4 mr-2" />
                AI Start
              </Button>
            )}
            {step.status === 'in-progress' && (
              <Button 
                size="sm"
                onClick={() => onStepAction(step.id, 'complete')}
                className="bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                AI Complete
              </Button>
            )}
            {step.status === 'completed' && (
              <Badge className="bg-green-100 text-green-800 px-3 py-1">
                ✓ Completed
              </Badge>
            )}
            
            {step.insuranceRelevant && (
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => toast({ title: "Insurance Documentation", description: "Auto-generated documentation sent to insurance portal" })}
              >
                <FileText className="h-4 w-4 mr-2" />
                View Docs
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmergencyStepCard;
