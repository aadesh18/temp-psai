
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Brain } from 'lucide-react';

const ModelPerformanceCard = () => {
  return (
    <Card className="bg-gray-900/95 border-red-500/20 backdrop-blur-sm shadow-3d hover:shadow-3d-hover transition-all duration-300">
      <CardHeader>
        <CardTitle className="text-white">AI Model Performance</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 bg-blue-900/30 rounded-lg border border-blue-500/20">
            <p className="text-2xl font-bold text-blue-400">94.2%</p>
            <p className="text-sm text-gray-300">Prediction Accuracy</p>
          </div>
          <div className="text-center p-4 bg-green-900/30 rounded-lg border border-green-500/20">
            <p className="text-2xl font-bold text-green-400">87%</p>
            <p className="text-sm text-gray-300">Downtime Reduction</p>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">HVAC Systems</span>
            <div className="flex items-center gap-2">
              <Progress value={92} className="w-20 h-2" />
              <span className="text-sm font-medium text-white">92%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Elevators</span>
            <div className="flex items-center gap-2">
              <Progress value={89} className="w-20 h-2" />
              <span className="text-sm font-medium text-white">89%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Plumbing</span>
            <div className="flex items-center gap-2">
              <Progress value={85} className="w-20 h-2" />
              <span className="text-sm font-medium text-white">85%</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">Electrical</span>
            <div className="flex items-center gap-2">
              <Progress value={91} className="w-20 h-2" />
              <span className="text-sm font-medium text-white">91%</span>
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-purple-900/30 rounded-lg border border-purple-500/20">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="h-4 w-4 text-purple-400" />
            <span className="text-sm font-medium text-white">AI Learning Status</span>
          </div>
          <p className="text-xs text-gray-300">
            Models are continuously learning from 12,450 data points across 45 properties.
            Last updated: 2 hours ago
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ModelPerformanceCard;
