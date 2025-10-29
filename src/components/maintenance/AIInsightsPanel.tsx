
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain } from 'lucide-react';

interface InsightItem {
  type: string;
  message: string;
  action: string;
}

interface AIInsightsPanelProps {
  insights: InsightItem[];
}

const AIInsightsPanel: React.FC<AIInsightsPanelProps> = ({ insights }) => {
  return (
    <Card className="bg-gray-900/95 border-red-500/20 backdrop-blur-sm shadow-3d hover:shadow-3d-hover transition-all duration-300">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Brain className="h-5 w-5 text-purple-400" />
          AI-Powered Insights
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {insights.map((insight, index) => (
            <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-purple-900/30 to-blue-900/30 border border-purple-500/20">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  insight.type === 'urgent' ? 'bg-red-500' : 
                  insight.type === 'cost' ? 'bg-green-500' : 'bg-blue-500'
                }`} />
                <span className="text-sm text-white">{insight.message}</span>
              </div>
              <Button variant="outline" size="sm" className="border-red-500/30 text-white hover:bg-red-500/10">
                {insight.action}
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default AIInsightsPanel;
