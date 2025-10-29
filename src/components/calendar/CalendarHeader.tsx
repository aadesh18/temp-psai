
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight, Zap, TrendingUp, RefreshCw } from 'lucide-react';

interface CalendarHeaderProps {
  currentDate: Date;
  onDateChange: (date: Date) => void;
  autoPilotMode: boolean;
  onAutoPilotToggle: (enabled: boolean) => void;
  efficiencyScore: number;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentDate,
  onDateChange,
  autoPilotMode,
  onAutoPilotToggle,
  efficiencyScore
}) => {
  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 1 : -1));
    onDateChange(newDate);
  };

  const getEfficiencyColor = (score: number) => {
    if (score >= 85) return 'bg-green-500';
    if (score >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-card/50 backdrop-blur-xl rounded-2xl p-6 border border-red-500/20">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        {/* Date Navigation */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigateMonth('prev')}
              className="text-foreground hover:bg-red-500/20"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <h1 className="text-2xl font-bold text-foreground">
              {currentDate.toLocaleDateString('en-US', { 
                month: 'long', 
                year: 'numeric' 
              })}
            </h1>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigateMonth('next')}
              className="text-foreground hover:bg-red-500/20"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onDateChange(new Date())}
            className="text-foreground border-red-500/30 hover:bg-red-500/20"
          >
            Today
          </Button>
        </div>

        {/* Smart Features */}
        <div className="flex items-center gap-4">
          {/* Efficiency Score */}
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-green-400" />
            <span className="text-sm text-gray-300">Efficiency</span>
            <Badge className={`${getEfficiencyColor(efficiencyScore)} text-foreground`}>
              {efficiencyScore}%
            </Badge>
          </div>

          {/* Auto-Pilot Toggle */}
          <Button
            variant={autoPilotMode ? "default" : "outline"}
            size="sm"
            onClick={() => onAutoPilotToggle(!autoPilotMode)}
            className={autoPilotMode 
              ? "bg-blue-600 hover:bg-blue-700 text-foreground" 
              : "text-foreground border-blue-500/30 hover:bg-blue-500/20"
            }
          >
            <Zap className="h-4 w-4 mr-2" />
            Auto-Pilot {autoPilotMode ? 'ON' : 'OFF'}
          </Button>

          {/* Refresh */}
          <Button
            variant="outline"
            size="sm"
            className="text-foreground border-gray-500/30 hover:bg-gray-500/20"
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Smart Insights Bar */}
      {autoPilotMode && (
        <div className="mt-4 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-blue-400" />
            <span className="text-sm text-blue-300">
              Auto-Pilot Active: AI is optimizing schedules for maximum efficiency
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarHeader;
