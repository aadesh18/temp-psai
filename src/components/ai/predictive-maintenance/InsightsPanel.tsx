import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, Activity, TrendingUp, Zap, Calendar } from 'lucide-react';

const InsightsPanel: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5" />
          AI-Generated Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border">
            <Activity className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <div className="font-medium text-blue-900">Pattern Detection</div>
              <div className="text-sm text-blue-700">HVAC systems show 31% higher failure rate during peak summer months. Recommend proactive maintenance scheduling for May-June.</div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border">
            <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <div className="font-medium text-green-900">Cost Optimization</div>
              <div className="text-sm text-green-700">Switching to predictive maintenance could reduce annual maintenance costs by $47,000 across your portfolio.</div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg border">
            <Zap className="h-5 w-5 text-purple-600 mt-0.5" />
            <div>
              <div className="font-medium text-purple-900">Efficiency Insight</div>
              <div className="text-sm text-purple-700">Equipment running at 85%+ utilization shows 2.3x faster degradation. Consider load balancing strategies.</div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border">
            <Calendar className="h-5 w-5 text-orange-600 mt-0.5" />
            <div>
              <div className="font-medium text-orange-900">Scheduling Optimization</div>
              <div className="text-sm text-orange-700">Maintenance windows between 10 PM - 6 AM show 23% faster completion times and 67% less tenant disruption.</div>
            </div>
          </div>
        </div>

        <Button className="w-full">Generate Detailed Report</Button>
      </CardContent>
    </Card>
  );
};

export default InsightsPanel;