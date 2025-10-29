import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Clock, TrendingUp } from 'lucide-react';

interface OvertimeWarningCardProps {
  weeklyHours: number;
  standardHours: number;
  overtimeHours: number;
  hoursUntilOvertime: number;
  isOvertimeWeek: boolean;
}

const OvertimeWarningCard: React.FC<OvertimeWarningCardProps> = ({
  weeklyHours,
  standardHours,
  overtimeHours,
  hoursUntilOvertime,
  isOvertimeWeek
}) => {
  if (weeklyHours < standardHours - 10) return null; // Only show when approaching limits

  const getProgressColor = () => {
    if (isOvertimeWeek) return 'bg-red-500';
    if (hoursUntilOvertime <= 5) return 'bg-orange-500';
    return 'bg-blue-500';
  };

  const getCardColor = () => {
    if (isOvertimeWeek) return 'border-l-red-500 bg-red-50/10';
    if (hoursUntilOvertime <= 5) return 'border-l-orange-500 bg-orange-50/10';
    return 'border-l-blue-500 bg-blue-50/10';
  };

  const progressPercentage = Math.min((weeklyHours / standardHours) * 100, 100);

  return (
    <Card className={`bg-black/90 backdrop-blur-sm border-white/20 text-white border-l-4 ${getCardColor()}`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-white">
          <Clock className="h-5 w-5" />
          Weekly Hours Tracker
          {isOvertimeWeek && (
            <Badge className="bg-red-600 text-white">
              <AlertTriangle className="h-3 w-3 mr-1" />
              OVERTIME
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-white/70">This Week</span>
            <span className="font-semibold text-white">{weeklyHours.toFixed(1)}h / {standardHours}h</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${getProgressColor()}`}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Status Information */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-white/70">Regular Hours</p>
            <p className="font-semibold text-white">{Math.min(weeklyHours, standardHours).toFixed(1)}h</p>
          </div>
          <div>
            <p className="text-white/70">
              {isOvertimeWeek ? 'Overtime Hours' : 'Until Overtime'}
            </p>
            <p className={`font-semibold ${isOvertimeWeek ? 'text-red-400' : 'text-white'}`}>
              {isOvertimeWeek ? `${overtimeHours.toFixed(1)}h` : `${hoursUntilOvertime.toFixed(1)}h`}
            </p>
          </div>
        </div>

        {/* Warning Messages */}
        {isOvertimeWeek && (
          <div className="flex items-center gap-2 p-3 bg-red-600/20 rounded-lg">
            <TrendingUp className="h-4 w-4 text-red-400" />
            <div className="text-xs">
              <p className="font-semibold text-red-400">Overtime Rate Active</p>
              <p className="text-red-300">You're earning 1.5x pay for overtime hours</p>
            </div>
          </div>
        )}

        {!isOvertimeWeek && hoursUntilOvertime <= 5 && (
          <div className="flex items-center gap-2 p-3 bg-orange-600/20 rounded-lg">
            <AlertTriangle className="h-4 w-4 text-orange-400" />
            <div className="text-xs">
              <p className="font-semibold text-orange-400">Approaching Overtime</p>
              <p className="text-orange-300">Plan your remaining work hours carefully</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default OvertimeWarningCard;