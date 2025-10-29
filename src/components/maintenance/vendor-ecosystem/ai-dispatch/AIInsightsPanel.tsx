
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, TrendingUp, CheckCircle2, AlertTriangle } from 'lucide-react';
import { VendorDispatchRecommendation } from './types';

interface AIInsightsPanelProps {
  recommendations: VendorDispatchRecommendation[];
}

const AIInsightsPanel: React.FC<AIInsightsPanelProps> = ({ recommendations }) => {
  return (
    <Card className="bg-gray-900/95 border-red-500/30">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-yellow-400" />
          Real-Time AI Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-blue-400" />
              <span className="text-blue-300 font-medium">Performance Prediction</span>
            </div>
            <p className="text-sm text-gray-300">
              {recommendations[0]?.vendorName || 'Top vendor'} shows {recommendations[0]?.successProbability || 97}% likelihood of completing job within SLA based on inSITE22™ historical patterns.
            </p>
          </div>

          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="h-4 w-4 text-green-400" />
              <span className="text-green-300 font-medium">Cost Optimization</span>
            </div>
            <p className="text-sm text-gray-300">
              AI detected 12% cost savings opportunity through optimal vendor selection based on inSITE22™ performance data.
            </p>
          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-yellow-400" />
              <span className="text-yellow-300 font-medium">Capacity Alert</span>
            </div>
            <p className="text-sm text-gray-300">
              {recommendations[1]?.vendorName || 'Secondary vendor'} approaching capacity limit. Consider backup vendor for upcoming requests.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AIInsightsPanel;
