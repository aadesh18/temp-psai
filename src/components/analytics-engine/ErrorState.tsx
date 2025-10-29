import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

interface ErrorStateProps {
  error: string;
}

const ErrorState: React.FC<ErrorStateProps> = ({ error }) => {
  return (
    <Card className="border-red-500/20 bg-red-500/5">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 text-red-400">
          <AlertTriangle className="h-5 w-5" />
          <span>Error loading analytics: {error}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default ErrorState;