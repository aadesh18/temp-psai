
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AdditionalSections: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="bg-gray-900/95 border-red-500/30">
        <CardHeader>
          <CardTitle className="text-white">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="text-sm text-gray-400">
              No recent activity
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-900/95 border-red-500/30">
        <CardHeader>
          <CardTitle className="text-white">AI Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="text-sm text-gray-400">
              No active recommendations
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-900/95 border-red-500/30">
        <CardHeader>
          <CardTitle className="text-white">System Health</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-300 text-sm">All systems operational</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdditionalSections;
