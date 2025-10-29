
import React from 'react';
import { Sparkles } from 'lucide-react';

const MetricsHeader: React.FC = () => {
  return (
    <div className="flex items-center justify-start mb-6 animate-slide-up gap-3">
      <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg">
        <Sparkles className="h-5 w-5 text-white" />
      </div>
      <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-gray-100 dark:via-gray-200 dark:to-gray-100 bg-clip-text text-transparent">
        Key Metrics
      </h2>
    </div>
  );
};

export default MetricsHeader;
