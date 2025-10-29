import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Play, 
  Pause, 
  Coffee, 
  Clock, 
  DollarSign,
  TrendingUp 
} from 'lucide-react';

interface JobTimerProps {
  elapsedTime: string;
  isRunning: boolean;
  isOnBreak: boolean;
  estimatedDuration?: string;
  hourlyRate?: number;
  onPause: () => void;
  onResume: () => void;
  onStartBreak: () => void;
  onEndBreak: () => void;
}

const JobTimer: React.FC<JobTimerProps> = ({
  elapsedTime,
  isRunning,
  isOnBreak,
  estimatedDuration = "1-2 hours",
  hourlyRate = 85,
  onPause,
  onResume,
  onStartBreak,
  onEndBreak
}) => {
  const calculateCost = () => {
    const [minutes, seconds] = elapsedTime.split(':').slice(-2).map(Number);
    const totalMinutes = minutes + (seconds / 60);
    const cost = (totalMinutes / 60) * hourlyRate;
    return cost.toFixed(2);
  };

  const getStatusColor = () => {
    if (isOnBreak) return 'bg-yellow-500/20 border-yellow-500/30';
    if (isRunning) return 'bg-green-500/20 border-green-500/30';
    return 'bg-red-500/20 border-red-500/30';
  };

  const getStatusText = () => {
    if (isOnBreak) return 'On Break';
    if (isRunning) return 'Active';
    return 'Paused';
  };

  return (
    <Card className={`bg-white/10 backdrop-blur-sm border-white/20 ${getStatusColor()}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-white" />
            <span className="text-white font-medium">Job Timer</span>
          </div>
          <Badge 
            variant="outline" 
            className={`${
              isOnBreak 
                ? 'bg-yellow-500/20 text-yellow-200 border-yellow-500/30' 
                : isRunning 
                  ? 'bg-green-500/20 text-green-200 border-green-500/30'
                  : 'bg-red-500/20 text-red-200 border-red-500/30'
            }`}
          >
            {getStatusText()}
          </Badge>
        </div>

        {/* Main Timer Display */}
        <div className="text-center mb-4">
          <div className="text-4xl font-mono font-bold text-white mb-2">
            {elapsedTime}
          </div>
          <div className="text-white/70 text-sm">
            Estimated: {estimatedDuration}
          </div>
        </div>

        {/* Cost Calculation */}
        <div className="flex items-center justify-center gap-2 mb-4 p-2 bg-white/5 rounded-lg">
          <DollarSign className="h-4 w-4 text-green-400" />
          <span className="text-white font-medium">
            Cost: ${calculateCost()}
          </span>
          <span className="text-white/70 text-sm">
            @ ${hourlyRate}/hr
          </span>
        </div>

        {/* Timer Controls */}
        <div className="flex gap-2">
          {isOnBreak ? (
            <Button
              onClick={onEndBreak}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              size="sm"
            >
              <Play className="h-4 w-4 mr-2" />
              Resume Work
            </Button>
          ) : (
            <>
              <Button
                onClick={isRunning ? onPause : onResume}
                variant="outline"
                className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
                size="sm"
              >
                {isRunning ? (
                  <>
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Resume
                  </>
                )}
              </Button>
              <Button
                onClick={onStartBreak}
                variant="outline"
                className="flex-1 bg-yellow-500/20 border-yellow-500/30 text-yellow-200 hover:bg-yellow-500/30"
                size="sm"
              >
                <Coffee className="h-4 w-4 mr-2" />
                Break
              </Button>
            </>
          )}
        </div>

        {/* Efficiency Indicator */}
        <div className="mt-3 p-2 bg-white/5 rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/70">Efficiency</span>
            <div className="flex items-center gap-1 text-green-400">
              <TrendingUp className="h-3 w-3" />
              <span>98%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default JobTimer;