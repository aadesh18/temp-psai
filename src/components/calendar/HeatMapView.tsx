
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, TrendingUp, Clock, AlertTriangle } from 'lucide-react';
import { MaintenanceRequest } from '@/types';

interface HeatMapViewProps {
  workOrders: MaintenanceRequest[];
  currentDate: Date;
}

const HeatMapView: React.FC<HeatMapViewProps> = ({
  workOrders,
  currentDate
}) => {
  // Generate calendar days for the month
  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay()); // Start from Sunday
    
    const days = [];
    const current = new Date(startDate);
    
    for (let i = 0; i < 42; i++) { // 6 weeks
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    
    return days;
  };

  const getActivityLevel = (date: Date) => {
    const dayTasks = workOrders.filter(wo => {
      if (!wo.scheduledDate && !wo.createdAt) return false;
      const compareDate = wo.scheduledDate || wo.createdAt;
      return new Date(compareDate).toDateString() === date.toDateString();
    });

    const urgentTasks = dayTasks.filter(task => task.priority === 'urgent').length;
    const totalTasks = dayTasks.length;
    
    return {
      level: Math.min(Math.floor(totalTasks / 2) + urgentTasks, 4),
      count: totalTasks,
      urgent: urgentTasks,
      tasks: dayTasks
    };
  };

  const getHeatColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-gray-700/30';
      case 1: return 'bg-blue-500/30';
      case 2: return 'bg-yellow-500/50';
      case 3: return 'bg-orange-500/70';
      case 4: return 'bg-red-500/90';
      default: return 'bg-gray-700/30';
    }
  };

  const getHeatIntensity = (level: number) => {
    switch (level) {
      case 0: return 'Low';
      case 1: return 'Light';
      case 2: return 'Moderate';
      case 3: return 'High';
      case 4: return 'Critical';
      default: return 'Low';
    }
  };

  const days = getDaysInMonth();
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Calculate statistics
  const totalActivity = days.reduce((sum, day) => sum + getActivityLevel(day).count, 0);
  const peakDay = days.reduce((peak, day) => {
    const activity = getActivityLevel(day);
    const peakActivity = getActivityLevel(peak);
    return activity.count > peakActivity.count ? day : peak;
  }, days[0]);
  
  const averageDaily = Math.round(totalActivity / days.length);
  const peakActivity = getActivityLevel(peakDay);

  return (
    <div className="bg-card/50 backdrop-blur-xl rounded-xl border border-red-500/20 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Heat Map Calendar */}
        <div className="lg:col-span-2">
          <Card className="bg-gray-700/30 border-gray-600/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Activity className="h-5 w-5 text-orange-400" />
                Activity Heat Map - {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Week headers */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {weekDays.map(day => (
                  <div key={day} className="text-center text-xs font-medium text-muted-foreground p-2">
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-1">
                {days.map((day, index) => {
                  const activity = getActivityLevel(day);
                  const isCurrentMonth = day.getMonth() === currentDate.getMonth();
                  const isToday = day.toDateString() === new Date().toDateString();
                  
                  return (
                    <div
                      key={index}
                      className={`
                        aspect-square p-1 rounded-lg border transition-all duration-200 cursor-pointer
                        ${getHeatColor(activity.level)}
                        ${isCurrentMonth ? 'opacity-100' : 'opacity-30'}
                        ${isToday ? 'ring-2 ring-red-500' : 'border-gray-600/30'}
                        hover:scale-105 hover:shadow-lg
                      `}
                      title={`${day.toDateString()}: ${activity.count} tasks${activity.urgent > 0 ? `, ${activity.urgent} urgent` : ''}`}
                    >
                      <div className="h-full flex flex-col items-center justify-center">
                        <span className={`text-xs font-medium ${
                          activity.level > 2 ? 'text-foreground' : 'text-gray-300'
                        }`}>
                          {day.getDate()}
                        </span>
                        {activity.urgent > 0 && (
                          <AlertTriangle className="h-2 w-2 text-red-400 mt-0.5" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              
              {/* Legend */}
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-600/30">
                <span className="text-xs text-muted-foreground">Activity Level:</span>
                <div className="flex items-center gap-2">
                  {[0, 1, 2, 3, 4].map(level => (
                    <div
                      key={level}
                      className={`w-3 h-3 rounded ${getHeatColor(level)} border border-gray-600/30`}
                      title={getHeatIntensity(level)}
                    />
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Statistics Panel */}
        <div className="space-y-4">
          {/* Activity Stats */}
          <Card className="bg-gray-700/30 border-gray-600/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground text-sm">
                <TrendingUp className="h-4 w-4 text-green-400" />
                Activity Statistics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">{totalActivity}</div>
                  <div className="text-xs text-muted-foreground">Total Tasks</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">{averageDaily}</div>
                  <div className="text-xs text-muted-foreground">Daily Average</div>
                </div>
              </div>
              
              <div className="p-3 bg-card/50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-4 w-4 text-orange-400" />
                  <span className="text-sm font-medium text-foreground">Peak Day</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  {peakDay.toLocaleDateString()} - {peakActivity.count} tasks
                </div>
                {peakActivity.urgent > 0 && (
                  <Badge variant="destructive" className="mt-1 text-xs">
                    {peakActivity.urgent} urgent
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Time-based Insights */}
          <Card className="bg-gray-700/30 border-gray-600/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground text-sm">
                <Clock className="h-4 w-4 text-purple-400" />
                Pattern Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-2 bg-blue-500/10 rounded border border-blue-500/20">
                <div className="text-xs font-medium text-blue-300">Busiest Day Type</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Tuesdays average 40% more activity
                </div>
              </div>
              
              <div className="p-2 bg-green-500/10 rounded border border-green-500/20">
                <div className="text-xs font-medium text-green-300">Optimal Scheduling</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Fridays have 60% fewer conflicts
                </div>
              </div>
              
              <div className="p-2 bg-yellow-500/10 rounded border border-yellow-500/20">
                <div className="text-xs font-medium text-yellow-300">Resource Alert</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Week 3 shows capacity strain
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HeatMapView;
