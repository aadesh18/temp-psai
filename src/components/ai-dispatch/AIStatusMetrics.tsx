import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Brain, Zap, Target, Activity } from 'lucide-react';
import { VendorDispatchMetrics } from '@/types/ai-dispatch';

interface AIStatusMetricsProps {
  metrics: VendorDispatchMetrics;
  dispatchQueue: number;
}

const AIStatusMetrics: React.FC<AIStatusMetricsProps> = ({ metrics, dispatchQueue }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card className="bg-blue-500/10 border-blue-500/30">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Brain className="h-8 w-8 text-blue-400" />
            <div>
              <p className="text-sm text-blue-300">AI Engine Status</p>
              <p className="text-lg font-bold text-blue-400">ACTIVE</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-green-500/10 border-green-500/30">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Activity className="h-8 w-8 text-green-400" />
            <div>
              <p className="text-sm text-green-300">Dispatch Queue</p>
              <p className="text-lg font-bold text-green-400">{dispatchQueue}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-purple-500/10 border-purple-500/30">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Target className="h-8 w-8 text-purple-400" />
            <div>
              <p className="text-sm text-purple-300">Accuracy</p>
              <p className="text-lg font-bold text-purple-400">{metrics.aiAccuracy.toFixed(1)}%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-orange-500/10 border-orange-500/30">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Zap className="h-8 w-8 text-orange-400" />
            <div>
              <p className="text-sm text-orange-300">Predictions</p>
              <p className="text-lg font-bold text-orange-400">47 Active</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIStatusMetrics;