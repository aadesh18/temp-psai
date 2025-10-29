
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Brain, MapPin } from 'lucide-react';
import { EmergencyStep } from './types';

interface EmergencyHeaderProps {
  emergency: any;
  timeElapsed: number;
  steps: EmergencyStep[];
}

const EmergencyHeader: React.FC<EmergencyHeaderProps> = ({
  emergency,
  timeElapsed,
  steps
}) => {
  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const completedSteps = steps.filter(step => step.status === 'completed').length;
  const progressPercentage = (completedSteps / steps.length) * 100;
  const criticalPathSteps = steps.filter(step => step.criticalPath);
  const criticalPathProgress = (criticalPathSteps.filter(step => step.status === 'completed').length / criticalPathSteps.length) * 100;

  return (
    <Card className="bg-gradient-to-r from-gray-600 to-gray-700 border-gray-300">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-2xl text-foreground">
              <Brain className="h-7 w-7 text-foreground" />
              Advanced AI Emergency Protocol - {emergency?.type?.toUpperCase()}
            </CardTitle>
            <p className="text-gray-200 mt-2 flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {emergency?.location}
            </p>
            <Badge className="mt-2 bg-gray-500 text-foreground border-gray-400">
              Replacing outdated binders & PDFs with real-time AI coordination
            </Badge>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-foreground">{formatTime(timeElapsed)}</div>
            <p className="text-sm text-gray-200">Live Timer</p>
            <Badge className="mt-1 bg-gray-500 text-foreground border-gray-400">
              78% faster than traditional methods
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold mb-2 text-foreground">Overall Progress</h4>
            <Progress value={progressPercentage} className="h-4 mb-2" />
            <p className="text-sm text-gray-200">{completedSteps}/{steps.length} steps completed ({Math.round(progressPercentage)}%)</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-foreground">Critical Path (Business Impact)</h4>
            <Progress value={criticalPathProgress} className="h-4 mb-2" />
            <p className="text-sm text-gray-200">Critical: {Math.round(criticalPathProgress)}% complete</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-foreground">AI Automation Level</h4>
            <div className="flex gap-2 flex-wrap">
              <Badge className="bg-gray-500 text-foreground border-gray-400">85% Automated</Badge>
              <Badge className="bg-gray-500 text-foreground border-gray-400">15% AI-Assisted</Badge>
            </div>
            <p className="text-sm text-gray-200 mt-2">Zero manual coordination required</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EmergencyHeader;
