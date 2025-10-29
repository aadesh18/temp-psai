import React from 'react';
import { Button } from '@/components/ui/button';
import { Brain, Search, RefreshCw } from 'lucide-react';

interface HeaderProps {
  onRunDetection: () => void;
  onRefresh: () => void;
  loading: boolean;
}

const Header: React.FC<HeaderProps> = ({ onRunDetection, onRefresh, loading }) => {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <Brain className="h-8 w-8 text-primary" />
          Dual-Vertical Analytics Engine
        </h2>
        <p className="text-muted-foreground">Advanced pattern detection and vendor performance analysis</p>
      </div>
      <div className="flex gap-2">
        <Button 
          onClick={onRunDetection} 
          variant="outline"
          disabled={loading}
        >
          <Search className="h-4 w-4 mr-2" />
          Run Detection
        </Button>
        <Button 
          onClick={onRefresh} 
          variant="outline"
          disabled={loading}
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>
    </div>
  );
};

export default Header;