
import React from 'react';
import { Button } from '@/components/ui/button';
import { LayoutGrid, List, Table } from 'lucide-react';

export type ViewType = 'kanban' | 'list' | 'table';

interface ViewToggleProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const ViewToggle = ({ currentView, onViewChange }: ViewToggleProps) => {
  const viewOptions = [
    { type: 'kanban' as ViewType, icon: LayoutGrid, label: 'Kanban' },
    { type: 'list' as ViewType, icon: List, label: 'List' },
    { type: 'table' as ViewType, icon: Table, label: 'Table' }
  ];

  return (
    <div className="flex rounded-lg border border-gray-600 overflow-hidden">
      {viewOptions.map((option) => {
        const Icon = option.icon;
        return (
          <Button
            key={option.type}
            variant={currentView === option.type ? "default" : "ghost"}
            size="sm"
            onClick={() => onViewChange(option.type)}
            className={`rounded-none border-0 ${
              currentView === option.type 
                ? 'bg-blue-600 text-foreground' 
                : 'bg-card text-gray-300 hover:bg-muted'
            }`}
          >
            <Icon className="h-4 w-4 mr-2" />
            {option.label}
          </Button>
        );
      })}
    </div>
  );
};

export default ViewToggle;
