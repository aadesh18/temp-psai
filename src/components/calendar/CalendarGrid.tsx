
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MaintenanceRequest } from '@/types';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';
import { Clock, MapPin, User, AlertTriangle } from 'lucide-react';
import { CalendarView } from '@/pages/SmartOperationsCalendar';

interface CalendarGridProps {
  view: CalendarView;
  currentDate: Date;
  workOrders: MaintenanceRequest[];
  teamMembers: MaintenanceTeamMember[];
  onTaskDrop: (taskId: string, newDate: Date, newAssignee?: string) => void;
  onTaskSelect: (taskId: string) => void;
}

const CalendarGrid: React.FC<CalendarGridProps> = ({
  view,
  currentDate,
  workOrders,
  teamMembers,
  onTaskDrop,
  onTaskSelect
}) => {
  const [draggedTask, setDraggedTask] = useState<string | null>(null);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'border-green-500 bg-green-500/10';
      case 'in_progress': return 'border-blue-500 bg-blue-500/10';
      case 'scheduled': return 'border-yellow-500 bg-yellow-500/10';
      default: return 'border-gray-500 bg-gray-500/10';
    }
  };

  const getDatesForView = () => {
    const dates = [];
    const startDate = new Date(currentDate);
    
    if (view === 'day') {
      dates.push(new Date(startDate));
    } else if (view === 'week') {
      // Get start of week (Sunday)
      const day = startDate.getDay();
      startDate.setDate(startDate.getDate() - day);
      for (let i = 0; i < 7; i++) {
        dates.push(new Date(startDate));
        startDate.setDate(startDate.getDate() + 1);
      }
    } else if (view === 'month') {
      // Get first day of month
      startDate.setDate(1);
      const firstDay = startDate.getDay();
      startDate.setDate(startDate.getDate() - firstDay);
      
      for (let i = 0; i < 42; i++) { // 6 weeks
        dates.push(new Date(startDate));
        startDate.setDate(startDate.getDate() + 1);
      }
    }
    
    return dates;
  };

  const getTasksForDate = (date: Date) => {
    return workOrders.filter(wo => {
      if (!wo.scheduledDate) return false;
      const taskDate = new Date(wo.scheduledDate);
      return taskDate.toDateString() === date.toDateString();
    });
  };

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTask(taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, date: Date) => {
    e.preventDefault();
    if (draggedTask) {
      onTaskDrop(draggedTask, date);
      setDraggedTask(null);
    }
  };

  const dates = getDatesForView();

  return (
    <div className="bg-card/50 backdrop-blur-xl rounded-xl border border-red-500/20 overflow-hidden">
      {/* Calendar Grid */}
      <div className={`grid ${
        view === 'day' ? 'grid-cols-1' : 
        view === 'week' ? 'grid-cols-7' : 
        'grid-cols-7'
      } gap-px bg-gray-700/30`}>
        
        {/* Header */}
        {view !== 'day' && (
          <>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="bg-card p-3 text-center text-sm font-medium text-gray-300">
                {day}
              </div>
            ))}
          </>
        )}

        {/* Calendar Days */}
        {dates.map((date, index) => {
          const tasks = getTasksForDate(date);
          const isToday = date.toDateString() === new Date().toDateString();
          const isCurrentMonth = date.getMonth() === currentDate.getMonth();
          
          return (
            <div
              key={index}
              className={`bg-card/80 p-2 min-h-32 ${
                isCurrentMonth ? 'opacity-100' : 'opacity-50'
              } ${isToday ? 'ring-2 ring-red-500' : ''}`}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, date)}
            >
              {/* Date Header */}
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm font-medium ${
                  isToday ? 'text-red-400' : 'text-foreground'
                }`}>
                  {date.getDate()}
                </span>
                {tasks.length > 0 && (
                  <Badge variant="secondary" className="text-xs">
                    {tasks.length}
                  </Badge>
                )}
              </div>

              {/* Tasks */}
              <div className="space-y-1">
                {tasks.slice(0, view === 'month' ? 3 : 10).map((task) => (
                  <Card
                    key={task.id}
                    className={`p-2 cursor-move hover:shadow-lg transition-all bg-gray-700/50 border-gray-600/30 text-foreground ${
                      getStatusColor(task.status)
                    }`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    onClick={() => onTaskSelect(task.id)}
                  >
                    <div className="flex items-start gap-2">
                      <div className={`w-2 h-2 rounded-full mt-1 ${getPriorityColor(task.priority)}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-foreground truncate">
                          {task.title}
                        </p>
                        
                        {view !== 'month' && (
                          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                            {task.assignedTo && (
                              <div className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                <span>Assigned</span>
                              </div>
                            )}
                            {task.priority === 'urgent' && (
                              <AlertTriangle className="h-3 w-3 text-red-400" />
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
                
                {tasks.length > (view === 'month' ? 3 : 10) && (
                  <div className="text-xs text-muted-foreground text-center">
                    +{tasks.length - (view === 'month' ? 3 : 10)} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
