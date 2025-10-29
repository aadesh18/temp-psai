
import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, BarChart3, Users, Activity, Map } from 'lucide-react';
import { CalendarView } from '@/pages/SmartOperationsCalendar';

interface CalendarViewTabsProps {
  currentView: CalendarView;
  onViewChange: (view: CalendarView) => void;
}

const CalendarViewTabs: React.FC<CalendarViewTabsProps> = ({
  currentView,
  onViewChange
}) => {
  const views = [
    { id: 'day' as CalendarView, label: 'Day', icon: Calendar },
    { id: 'week' as CalendarView, label: 'Week', icon: Calendar },
    { id: 'month' as CalendarView, label: 'Month', icon: Calendar },
    { id: 'gantt' as CalendarView, label: 'Timeline', icon: BarChart3 },
    { id: 'resources' as CalendarView, label: 'Resources', icon: Users },
    { id: 'heatmap' as CalendarView, label: 'Heat Map', icon: Activity }
  ];

  return (
    <div className="bg-card/50 backdrop-blur-xl rounded-xl p-4 border border-red-500/20">
      <Tabs value={currentView} onValueChange={(value) => onViewChange(value as CalendarView)}>
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 bg-gray-900/50">
          {views.map((view) => {
            const Icon = view.icon;
            return (
              <TabsTrigger 
                key={view.id}
                value={view.id}
                className="data-[state=active]:bg-red-600 data-[state=active]:text-foreground text-gray-300"
              >
                <Icon className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">{view.label}</span>
              </TabsTrigger>
            );
          })}
        </TabsList>
      </Tabs>
    </div>
  );
};

export default CalendarViewTabs;
