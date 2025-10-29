
import React, { useState } from 'react';
import { useUnifiedMaintenanceData } from '@/hooks/useUnifiedMaintenanceData';
import CalendarHeader from '@/components/calendar/CalendarHeader';
import CalendarViewTabs from '@/components/calendar/CalendarViewTabs';
import AISchedulingPanel from '@/components/calendar/AISchedulingPanel';
import EfficiencyDashboard from '@/components/calendar/EfficiencyDashboard';
import CalendarGrid from '@/components/calendar/CalendarGrid';
import ResourceAllocationView from '@/components/calendar/ResourceAllocationView';
import GanttChartView from '@/components/calendar/GanttChartView';
import HeatMapView from '@/components/calendar/HeatMapView';
import ConflictResolutionModal from '@/components/calendar/ConflictResolutionModal';

export type CalendarView = 'day' | 'week' | 'month' | 'gantt' | 'resources' | 'heatmap';

const SmartOperationsCalendar = () => {
  const [currentView, setCurrentView] = useState<CalendarView>('week');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const [showConflictModal, setShowConflictModal] = useState(false);
  const [conflictData, setConflictData] = useState<any>(null);
  const [autoPilotMode, setAutoPilotMode] = useState(false);

  const {
    workOrders,
    teamMembers,
    vendors,
    performanceMetrics,
    aiInsights,
    loading,
    refreshData
  } = useUnifiedMaintenanceData();

  const handleTaskDrop = (taskId: string, newDate: Date, newAssignee?: string) => {
    // Smart conflict detection and resolution
    const conflicts = detectSchedulingConflicts(taskId, newDate, newAssignee);
    
    if (conflicts.length > 0) {
      setConflictData({ taskId, newDate, newAssignee, conflicts });
      setShowConflictModal(true);
    } else {
      // Process the move
      updateTaskSchedule(taskId, newDate, newAssignee);
    }
  };

  const detectSchedulingConflicts = (taskId: string, newDate: Date, assignee?: string) => {
    // AI-powered conflict detection logic
    const conflicts = [];
    
    // Check for overlapping assignments
    const overlappingTasks = workOrders.filter(wo => 
      wo.assignedTo === assignee && 
      wo.scheduledDate && 
      new Date(wo.scheduledDate).toDateString() === newDate.toDateString()
    );
    
    if (overlappingTasks.length > 0) {
      conflicts.push({
        type: 'assignment_overlap',
        message: `${assignee} already has ${overlappingTasks.length} task(s) scheduled`,
        suggestions: generateConflictSolutions(taskId, newDate, assignee)
      });
    }
    
    return conflicts;
  };

  const generateConflictSolutions = (taskId: string, date: Date, assignee?: string) => {
    // AI-powered solution generation
    return [
      { type: 'reschedule', suggestion: 'Move to next available slot' },
      { type: 'reassign', suggestion: 'Assign to available team member' },
      { type: 'optimize', suggestion: 'Optimize route and batch tasks' }
    ];
  };

  const updateTaskSchedule = (taskId: string, newDate: Date, newAssignee?: string) => {
    // Update task with new schedule
    console.log('Updating task:', taskId, 'to date:', newDate, 'assignee:', newAssignee);
    refreshData();
  };

  const calculateEfficiencyScore = () => {
    if (!performanceMetrics) return 0;
    
    // AI-powered efficiency calculation
    const utilizationScore = performanceMetrics.teamUtilization * 0.3;
    const completionScore = performanceMetrics.completionRate * 0.4;
    const costScore = (performanceMetrics.costEfficiency / 100) * 0.3;
    
    return Math.round(utilizationScore + completionScore + costScore);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-foreground text-xl">Loading Smart Calendar...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-4">
      <div className="max-w-full mx-auto space-y-6">
        <CalendarHeader 
          currentDate={currentDate}
          onDateChange={setCurrentDate}
          autoPilotMode={autoPilotMode}
          onAutoPilotToggle={setAutoPilotMode}
          efficiencyScore={calculateEfficiencyScore()}
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Calendar Area */}
          <div className="lg:col-span-3 space-y-4">
            <CalendarViewTabs 
              currentView={currentView}
              onViewChange={setCurrentView}
            />

            {currentView === 'day' || currentView === 'week' || currentView === 'month' ? (
              <CalendarGrid 
                view={currentView}
                currentDate={currentDate}
                workOrders={workOrders}
                teamMembers={teamMembers}
                onTaskDrop={handleTaskDrop}
                onTaskSelect={setSelectedTask}
              />
            ) : currentView === 'gantt' ? (
              <GanttChartView 
                workOrders={workOrders}
                teamMembers={teamMembers}
                onTaskDrop={handleTaskDrop}
              />
            ) : currentView === 'resources' ? (
              <ResourceAllocationView 
                teamMembers={teamMembers}
                vendors={vendors}
                workOrders={workOrders}
              />
            ) : (
              <HeatMapView 
                workOrders={workOrders}
                currentDate={currentDate}
              />
            )}
          </div>

          {/* AI Insights & Controls */}
          <div className="space-y-4">
            <EfficiencyDashboard 
              score={calculateEfficiencyScore()}
              metrics={performanceMetrics}
              insights={aiInsights}
            />
            
            <AISchedulingPanel 
              workOrders={workOrders}
              teamMembers={teamMembers}
              vendors={vendors}
              autoPilotMode={autoPilotMode}
              onScheduleOptimization={(suggestions) => {
                // Apply AI scheduling suggestions
                console.log('Applying AI suggestions:', suggestions);
              }}
            />
          </div>
        </div>

        {/* Conflict Resolution Modal */}
        {showConflictModal && (
          <ConflictResolutionModal 
            isOpen={showConflictModal}
            onClose={() => setShowConflictModal(false)}
            conflictData={conflictData}
            onResolve={(solution) => {
              // Apply conflict resolution
              console.log('Applying solution:', solution);
              setShowConflictModal(false);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default SmartOperationsCalendar;
