
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle, Shield, Clock, CheckCircle, TrendingUp } from 'lucide-react';

const LossManagementOverview = () => {
  const lossMetrics = [
    {
      title: 'Active Losses',
      value: 2,
      icon: AlertTriangle,
      color: 'text-red-400',
      bgGradient: 'from-red-900/50 to-red-800/50',
      trend: 'Requiring attention'
    },
    {
      title: 'Small Losses',
      value: 15,
      icon: Shield,
      color: 'text-green-400',
      bgGradient: 'from-green-900/50 to-green-800/50',
      trend: 'This quarter'
    },
    {
      title: 'Large Losses',
      value: 3,
      icon: AlertTriangle,
      color: 'text-orange-400',
      bgGradient: 'from-orange-900/50 to-orange-800/50',
      trend: 'This year'
    },
    {
      title: 'Avg Response',
      value: '45m',
      icon: Clock,
      color: 'text-blue-400',
      bgGradient: 'from-blue-900/50 to-blue-800/50',
      trend: 'Response time'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-left mb-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Loss Management Overview</h3>
        <p className="text-gray-600">Real-time loss tracking and response metrics</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {lossMetrics.map((metric, index) => {
          const IconComponent = metric.icon;
          
          return (
            <Card 
              key={`loss-${index}`}
              className="group hover:shadow-md transition-all duration-200"
            >
              <CardContent className="p-6">
                <div className="flex flex-row items-center justify-between pb-2">
                  <div className="text-sm font-medium text-gray-600">{metric.title}</div>
                  <IconComponent className={`h-5 w-5 ${metric.color}`} />
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{metric.value}</div>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    {metric.title === 'Active Losses' && <TrendingUp className="h-3 w-3" />}
                    {metric.title === 'Small Losses' && <CheckCircle className="h-3 w-3" />}
                    {metric.title === 'Large Losses' && <TrendingUp className="h-3 w-3" />}
                    {metric.title === 'Avg Response' && <Clock className="h-3 w-3" />}
                    {metric.trend}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default LossManagementOverview;
