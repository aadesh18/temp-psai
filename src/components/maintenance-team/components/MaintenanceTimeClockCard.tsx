import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  Play,
  Pause,
  Coffee,
  AlertTriangle
} from 'lucide-react';

interface MaintenanceTimeClockCardProps {
  currentTime: Date;
  todayHours: number;
  isClocked: boolean;
  currentStatus: string;
  hasActiveUrgentJob?: boolean;
  onTimeAction: (action: string) => void;
  onBreakClick: () => void;
  onShowUrgentJob?: () => void;
}

const MaintenanceTimeClockCard: React.FC<MaintenanceTimeClockCardProps> = ({
  currentTime,
  todayHours,
  isClocked,
  currentStatus,
  hasActiveUrgentJob = false,
  onTimeAction,
  onBreakClick,
  onShowUrgentJob
}) => {
  return (
    <Card className="bg-gradient-to-br from-red-600 via-black to-red-900 text-white border-0 shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-red-100 text-sm">Current Time</p>
            <p className="text-2xl font-bold">{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
          </div>
          <div className="text-right">
            <p className="text-red-100 text-sm">Today's Hours</p>
            <p className="text-2xl font-bold">{todayHours.toFixed(1)}h</p>
          </div>
        </div>
        
        {/* Urgent Badge Button */}
        {hasActiveUrgentJob && (
          <div className="flex justify-end mb-3">
            <Button 
              onClick={onShowUrgentJob}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-full shadow-lg animate-pulse border-2 border-red-400"
              size="sm"
            >
              <AlertTriangle className="h-4 w-4 mr-2 animate-bounce" />
              URGENT JOB
            </Button>
          </div>
        )}
        
        <div className="flex items-center justify-between mb-4">
          <Badge className={`${isClocked ? 'bg-green-600' : 'bg-gray-600'} text-white shadow-sm`}>
            <Clock className="h-4 w-4 mr-1" />
            {currentStatus}
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {!isClocked ? (
            <Button 
              onClick={() => onTimeAction('clock_in')}
              className="h-12 bg-green-600 hover:bg-green-700 text-white font-semibold"
            >
              <Play className="h-5 w-5 mr-2" />
              Clock In
            </Button>
          ) : (
            <Button 
              onClick={() => onTimeAction('clock_out')}
              className="h-12 bg-red-600 hover:bg-red-700 text-white font-semibold"
            >
              <Pause className="h-5 w-5 mr-2" />
              Clock Out
            </Button>
          )}
          
          {isClocked && (
            <>
              {currentStatus === 'working' && (
                <Button 
                  onClick={onBreakClick}
                  className="h-12 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold border-0"
                >
                  <Coffee className="h-5 w-5 mr-2" />
                  Break
                </Button>
              )}
              
              {currentStatus === 'on_break' && (
                <Button 
                  onClick={() => onTimeAction('break_end')}
                  className="h-12 bg-orange-600 hover:bg-orange-700 text-white"
                >
                  <Play className="h-5 w-5 mr-2" />
                  End Break
                </Button>
              )}
              
              {currentStatus === 'lunch' && (
                <Button 
                  onClick={() => onTimeAction('lunch_end')}
                  className="h-12 bg-orange-600 hover:bg-orange-700 text-white"
                >
                  <Play className="h-5 w-5 mr-2" />
                  End Lunch
                </Button>
              )}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default MaintenanceTimeClockCard;