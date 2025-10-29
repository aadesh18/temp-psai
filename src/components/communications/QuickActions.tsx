
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, MessageSquare, Users, FileText, Zap, Calendar } from 'lucide-react';

const QuickActions = () => {
  const actions = [
    {
      id: 'emergency',
      label: 'Emergency Alert',
      description: 'Send emergency notification to all',
      icon: Bell,
      color: 'bg-red-600 hover:bg-red-700'
    },
    {
      id: 'announcement',
      label: 'Mass Message',
      description: 'Send announcement to tenants',
      icon: MessageSquare,
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      id: 'vendor',
      label: 'Contact Vendor',
      description: 'Quick vendor communication',
      icon: Users,
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      id: 'report',
      label: 'Generate Report',
      description: 'Communication analytics report',
      icon: FileText,
      color: 'bg-purple-600 hover:bg-purple-700'
    }
  ];

  return (
    <Card className="shadow-3d hover:shadow-3d-hover">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-white">
          <Zap className="h-5 w-5 text-red-400" />
          <span>Quick Actions</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Button
              key={action.id}
              variant="outline"
              className="w-full justify-start h-auto p-4 bg-gray-800 border-gray-600 hover:bg-gray-700 text-white hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${action.color} text-white shadow-md`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-sm text-white">{action.label}</div>
                  <div className="text-xs text-gray-400">{action.description}</div>
                </div>
              </div>
            </Button>
          );
        })}
        
        <div className="pt-3 border-t border-gray-700">
          <Button variant="outline" className="w-full bg-gray-800 border-gray-600 hover:bg-gray-700 text-white" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            Schedule Message
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickActions;
