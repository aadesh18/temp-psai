
import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MaintenanceRequest } from '@/types';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';
import { Calendar, Clock, User } from 'lucide-react';

interface GanttChartViewProps {
  workOrders: MaintenanceRequest[];
  teamMembers: MaintenanceTeamMember[];
  onTaskDrop: (taskId: string, newDate: Date, newAssignee?: string) => void;
}

const GanttChartView: React.FC<GanttChartViewProps> = ({
  workOrders,
  teamMembers,
  onTaskDrop
}) => {
  const today = new Date();
  const daysToShow = 14; // Show 2 weeks
  
  const dates = Array.from({ length: daysToShow }, (_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    return date;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getTaskPosition = (scheduledDate: string) => {
    const taskDate = new Date(scheduledDate);
    const diffTime = taskDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, Math.min(diffDays, daysToShow - 1));
  };

  const scheduledTasks = workOrders.filter(wo => wo.scheduledDate);

  return (
    <div className="bg-card/50 backdrop-blur-xl rounded-xl border border-red-500/20 overflow-hidden">
      <div className="p-4 border-b border-gray-600/30">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-blue-400" />
          <h3 className="text-lg font-semibold text-foreground">Project Timeline</h3>
        </div>
      </div>

      <div className="overflow-x-auto">
        {/* Date Headers */}
        <div className="flex min-w-max">
          <div className="w-48 p-3 bg-gray-700/30 border-r border-gray-600/30">
            <span className="text-sm font-medium text-gray-300">Tasks</span>
          </div>
          {dates.map((date, index) => (
            <div key={index} className="w-24 p-3 bg-gray-700/30 border-r border-gray-600/30 text-center">
              <div className="text-xs text-gray-300">{date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
              <div className="text-sm font-medium text-foreground">{date.getDate()}</div>
            </div>
          ))}
        </div>

        {/* Task Rows */}
        <div className="min-w-max">
          {teamMembers.map((member) => {
            const memberTasks = scheduledTasks.filter(task => task.assignedTo === member.id);
            
            return (
              <div key={member.id} className="flex border-b border-gray-600/30">
                {/* Team Member Info */}
                <div className="w-48 p-3 bg-card/30 border-r border-gray-600/30">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-blue-400" />
                    <div>
                      <div className="text-sm font-medium text-foreground">{member.name}</div>
                      <div className="text-xs text-muted-foreground">{memberTasks.length} tasks</div>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="flex-1 relative" style={{ minWidth: `${daysToShow * 96}px` }}>
                  <div className="flex h-16">
                    {dates.map((_, dayIndex) => (
                      <div key={dayIndex} className="w-24 border-r border-gray-600/20 relative">
                        {/* Today indicator */}
                        {dayIndex === 0 && (
                          <div className="absolute inset-y-0 left-0 w-px bg-red-500 z-10" />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Task Bars */}
                  {memberTasks.map((task) => {
                    const position = getTaskPosition(task.scheduledDate!);
                    const estimatedDuration = 1; // Default 1 day, could be calculated
                    
                    return (
                      <Card
                        key={task.id}
                        className={`absolute top-2 h-12 ${getPriorityColor(task.priority)} 
                          hover:shadow-lg cursor-move transition-all duration-200
                          border-l-4 border-l-white`}
                        style={{
                          left: `${position * 96 + 4}px`,
                          width: `${Math.max(estimatedDuration * 96 - 8, 88)}px`
                        }}
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.setData('text/plain', task.id);
                        }}
                      >
                        <div className="p-2 h-full flex flex-col justify-center">
                          <div className="text-xs font-medium text-foreground truncate">
                            {task.title}
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            <Clock className="h-3 w-3 text-foreground/70" />
                            <span className="text-xs text-foreground/70">
                              {new Date(task.scheduledDate!).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Unassigned Tasks */}
        {workOrders.filter(wo => !wo.assignedTo && wo.status === 'pending').length > 0 && (
          <div className="flex border-b border-gray-600/30">
            <div className="w-48 p-3 bg-card/30 border-r border-gray-600/30">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-gray-300 border-gray-500">
                  Unassigned
                </Badge>
              </div>
            </div>
            <div className="flex-1 p-3">
              <div className="flex flex-wrap gap-2">
                {workOrders
                  .filter(wo => !wo.assignedTo && wo.status === 'pending')
                  .slice(0, 5)
                  .map((task) => (
                    <Card
                      key={task.id}
                      className={`p-2 ${getPriorityColor(task.priority)} cursor-move
                        hover:shadow-lg transition-all duration-200`}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', task.id);
                      }}
                    >
                      <div className="text-xs font-medium text-foreground">
                        {task.title}
                      </div>
                    </Card>
                  ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GanttChartView;
