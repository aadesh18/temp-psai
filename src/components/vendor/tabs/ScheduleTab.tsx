import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar,
  ChevronLeft, 
  ChevronRight,
  Clock,
  MapPin,
  Filter
} from 'lucide-react';

interface ScheduleTabProps {
  todayJobs: any[];
}

const ScheduleTab: React.FC<ScheduleTabProps> = ({ todayJobs }) => {
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');
  const [currentDate, setCurrentDate] = useState(new Date());

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getWeekDays = () => {
    const startOfWeek = new Date(currentDate);
    const day = startOfWeek.getDay();
    startOfWeek.setDate(startOfWeek.getDate() - day);
    
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      days.push(date);
    }
    return days;
  };

  const getMonthCalendar = () => {
    const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const calendar = [];
    const current = new Date(startDate);
    
    while (current <= lastDay || calendar.length < 42) {
      calendar.push(new Date(current));
      current.setDate(current.getDate() + 1);
      if (calendar.length >= 42) break;
    }
    
    return calendar;
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
    } else {
      newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 1 : -1));
    }
    setCurrentDate(newDate);
  };

  const getJobsForDate = (date: Date) => {
    return todayJobs.filter(job => {
      const jobDate = new Date(job.scheduledDate);
      return jobDate.toDateString() === date.toDateString();
    });
  };

  const formatMonthYear = () => {
    return currentDate.toLocaleDateString('en-US', { 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const formatWeekRange = () => {
    const days = getWeekDays();
    const start = days[0].toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const end = days[6].toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `${start} - ${end}, ${currentDate.getFullYear()}`;
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Header */}
      <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mb-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Schedule</h2>
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'week' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('week')}
              className={viewMode === 'week' ? 'bg-red-600 hover:bg-red-700' : 'bg-white/90 text-gray-900 border-gray-300 hover:bg-white'}
            >
              Week
            </Button>
            <Button
              variant={viewMode === 'month' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('month')}
              className={viewMode === 'month' ? 'bg-red-600 hover:bg-red-700' : 'bg-white/90 text-gray-900 border-gray-300 hover:bg-white'}
            >
              Month
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
        <div className="flex items-center justify-between">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => navigateDate('prev')}
            className="bg-white/90 text-gray-900 border-gray-300 hover:bg-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          
          <div className="text-center">
            <h3 className="font-semibold text-white">
              {viewMode === 'week' ? formatWeekRange() : formatMonthYear()}
            </h3>
          </div>
          
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => navigateDate('next')}
            className="bg-white/90 text-gray-900 border-gray-300 hover:bg-white"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Week View */}
      {viewMode === 'week' && (
        <div className="space-y-3">
          {getWeekDays().map((day, index) => {
            const jobs = getJobsForDate(day);
            const isToday = day.toDateString() === new Date().toDateString();
            
            return (
              <Card 
                key={index} 
                className={`bg-black/90 backdrop-blur-sm border-white/20 text-white ${isToday ? 'border-l-4 border-l-red-500' : ''}`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-white">
                      {day.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                      {isToday && <Badge className="ml-2 bg-red-600">Today</Badge>}
                    </CardTitle>
                    <Badge variant="outline" className="text-white border-white/20">{jobs.length} jobs</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  {jobs.length > 0 ? (
                    jobs.map((job) => (
                      <div key={job.id} className="flex items-center gap-3 p-2 bg-white/10 rounded">
                        <Badge className={getPriorityColor(job.priority)} />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate text-white">{job.title}</p>
                          <div className="flex items-center gap-2 text-xs text-white/70">
                            <Clock className="h-3 w-3" />
                            <span>{new Date(job.scheduledDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            <MapPin className="h-3 w-3 ml-2" />
                            <span className="truncate">{job.propertyName}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-white/70 text-center py-4">No jobs scheduled</p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Month View */}
      {viewMode === 'month' && (
        <Card className="bg-black/90 backdrop-blur-sm border-white/20 text-white">
          <CardContent className="p-4">
            {/* Calendar Header */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center text-sm font-medium text-white/70 p-2">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {getMonthCalendar().map((date, index) => {
                const jobs = getJobsForDate(date);
                const isCurrentMonth = date.getMonth() === currentDate.getMonth();
                const isToday = date.toDateString() === new Date().toDateString();
                
                return (
                  <div
                    key={index}
                    className={`
                      min-h-[60px] p-1 border rounded text-center relative
                      ${isCurrentMonth ? 'bg-white/10 text-white' : 'bg-white/5 text-white/50'}
                      ${isToday ? 'border-red-500 bg-red-500/20' : 'border-white/20'}
                    `}
                  >
                    <div className="text-sm font-medium">{date.getDate()}</div>
                    {jobs.length > 0 && (
                      <div className="absolute bottom-1 left-1 right-1">
                        <div className="flex gap-1 justify-center">
                          {jobs.slice(0, 3).map((job, jobIndex) => (
                            <div 
                              key={jobIndex}
                              className={`w-2 h-2 rounded-full ${getPriorityColor(job.priority).replace('bg-', 'bg-')}`}
                            />
                          ))}
                          {jobs.length > 3 && (
                            <div className="text-xs text-white/70">+{jobs.length - 3}</div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ScheduleTab;