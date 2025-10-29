import React from 'react';
import { RefreshCw } from 'lucide-react';

const LoadingState: React.FC = () => {
  return (
    <div className="flex items-center justify-center p-12">
      <RefreshCw className="h-8 w-8 animate-spin text-primary" />
      <span className="ml-2 text-muted-foreground">Analyzing patterns...</span>
    </div>
  );
};

export default LoadingState;