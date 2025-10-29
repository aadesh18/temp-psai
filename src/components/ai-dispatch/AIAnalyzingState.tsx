import React from 'react';
import { Brain } from 'lucide-react';

const AIAnalyzingState: React.FC = () => {
  return (
    <div className="text-center py-8">
      <Brain className="h-16 w-16 mx-auto mb-4 text-blue-400 animate-pulse" />
      <p className="text-lg font-semibold text-blue-400">VendorMind AI Analyzing...</p>
      <p className="text-muted-foreground">Processing 47 vendor profiles, 12 risk factors, and 230 data points</p>
    </div>
  );
};

export default AIAnalyzingState;