
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bot, Lightbulb, Clock, Zap, TrendingUp } from 'lucide-react';

const AIAssistant = () => {
  const [suggestions] = useState([
    {
      id: '1',
      type: 'urgent',
      title: 'Urgent Response Needed',
      description: 'Water leak in Unit 204 requires immediate attention',
      action: 'Auto-escalate to emergency team',
      icon: Clock,
      priority: 'high'
    },
    {
      id: '2',
      type: 'efficiency',
      title: 'Template Suggestion',
      description: 'Use "HVAC Troubleshooting" template for David Chen\'s request',
      action: 'Apply template',
      icon: Lightbulb,
      priority: 'medium'
    },
    {
      id: '3',
      type: 'prediction',
      title: 'Response Time Alert',
      description: 'Mike\'s Plumbing typically responds within 2 hours',
      action: 'Set reminder',
      icon: TrendingUp,
      priority: 'low'
    }
  ]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500/50 bg-red-900/20';
      case 'medium': return 'border-yellow-500/50 bg-yellow-900/20';
      case 'low': return 'border-green-500/50 bg-green-900/20';
      default: return 'border-gray-500/50 bg-gray-900/20';
    }
  };

  return (
    <Card className="shadow-3d hover:shadow-3d-hover">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-white">
          <Bot className="h-5 w-5 text-red-400" />
          <span>AI Assistant</span>
          <Badge variant="outline" className="bg-purple-900/30 text-purple-300 border-purple-500/50">
            Smart
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {suggestions.map((suggestion) => {
          const Icon = suggestion.icon;
          return (
            <div
              key={suggestion.id}
              className={`p-4 rounded-lg border-2 ${getPriorityColor(suggestion.priority)} transition-all duration-200 hover:shadow-md backdrop-blur-sm`}
            >
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-gray-800 rounded-lg shadow-sm border border-gray-600">
                  <Icon className="h-4 w-4 text-red-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-white text-sm mb-1">
                    {suggestion.title}
                  </h4>
                  <p className="text-xs text-gray-300 mb-3">
                    {suggestion.description}
                  </p>
                  <Button size="sm" className="bg-red-600 hover:bg-red-700 text-xs shadow-3d-red">
                    <Zap className="h-3 w-3 mr-1" />
                    {suggestion.action}
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
        
        <div className="pt-4 border-t border-gray-700">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-4 rounded-lg border border-gray-600">
            <h4 className="font-semibold text-white text-sm mb-2">
              💡 Today's AI Insights
            </h4>
            <ul className="text-xs text-gray-300 space-y-1">
              <li>• Response time improved by 23% this week</li>
              <li>• 3 maintenance requests can be auto-resolved</li>
              <li>• Peak communication hours: 9-11 AM</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AIAssistant;
