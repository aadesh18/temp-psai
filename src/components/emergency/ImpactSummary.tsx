
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Zap } from 'lucide-react';

const ImpactSummary: React.FC = () => {
  return (
    <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950 border-green-200 dark:border-green-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
          <Zap className="h-5 w-5 text-green-600 dark:text-green-400" />
          Impact vs. Traditional Methods
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-700 dark:text-green-400">↓78%</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Response Time</div>
            <div className="text-xs text-green-600 dark:text-green-400">vs. PDF binders</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-400">↓85%</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Manual Coordination</div>
            <div className="text-xs text-blue-600 dark:text-blue-400">AI orchestrated</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-700 dark:text-purple-400">↑400%</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Documentation Speed</div>
            <div className="text-xs text-purple-600 dark:text-purple-400">Auto-generated</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-700 dark:text-orange-400">↓60%</div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Business Interruption</div>
            <div className="text-xs text-orange-600 dark:text-orange-400">Predictive response</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ImpactSummary;
