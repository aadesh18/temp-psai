
import React from 'react';
import { Button } from '@/components/ui/button';
import { Map, List, Grid } from 'lucide-react';
import { ViewMode } from './types';

interface ViewModeToggleProps {
  currentMode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
}

const ViewModeToggle: React.FC<ViewModeToggleProps> = ({ currentMode, onModeChange }) => {
  return (
    <div className="flex gap-2">
      <Button
        variant={currentMode === 'map' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onModeChange('map')}
        className="bg-blue-600 hover:bg-blue-700"
      >
        <Map className="h-4 w-4 mr-1" />
        Map
      </Button>
      <Button
        variant={currentMode === 'list' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onModeChange('list')}
        className="bg-purple-600 hover:bg-purple-700"
      >
        <List className="h-4 w-4 mr-1" />
        List
      </Button>
      <Button
        variant={currentMode === 'grid' ? 'default' : 'outline'}
        size="sm"
        onClick={() => onModeChange('grid')}
        className="bg-green-600 hover:bg-green-700"
      >
        <Grid className="h-4 w-4 mr-1" />
        Grid
      </Button>
    </div>
  );
};

export default ViewModeToggle;
