import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Target, 
  Activity, 
  Clock, 
  Brain, 
  DollarSign, 
  Award 
} from 'lucide-react';
import { VendorDispatchMetrics } from '@/types/revolutionary-vendor-dispatch';

interface RevolutionaryMetricsDashboardProps {
  metrics: VendorDispatchMetrics;
}

const RevolutionaryMetricsDashboard: React.FC<RevolutionaryMetricsDashboardProps> = ({ metrics }) => {
  const metricCards = [
    {
      label: 'Active Vendors',
      value: metrics.totalVendors,
      icon: Target,
      color: 'blue',
      borderClass: 'border-l-blue-500',
      textClass: 'text-blue-500'
    },
    {
      label: 'Live Dispatches',
      value: metrics.activeDispatches,
      icon: Activity,
      color: 'green',
      borderClass: 'border-l-green-500',
      textClass: 'text-green-500'
    },
    {
      label: 'Avg Response',
      value: `${metrics.avgResponseTime.toFixed(1)}m`,
      icon: Clock,
      color: 'orange',
      borderClass: 'border-l-orange-500',
      textClass: 'text-orange-500'
    },
    {
      label: 'AI Accuracy',
      value: `${metrics.aiAccuracy.toFixed(1)}%`,
      icon: Brain,
      color: 'purple',
      borderClass: 'border-l-purple-500',
      textClass: 'text-purple-500'
    },
    {
      label: 'Cost Savings',
      value: `$${(metrics.predictedSavings/1000).toFixed(0)}k`,
      icon: DollarSign,
      color: 'yellow',
      borderClass: 'border-l-yellow-500',
      textClass: 'text-yellow-500'
    },
    {
      label: 'Prevented',
      value: metrics.preventedIncidents,
      icon: Award,
      color: 'red',
      borderClass: 'border-l-red-500',
      textClass: 'text-red-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {metricCards.map((metric, index) => {
        const IconComponent = metric.icon;
        return (
          <Card key={index} className={`border-l-4 ${metric.borderClass}`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <p className={`text-2xl font-bold ${metric.textClass}`}>{metric.value}</p>
                </div>
                <IconComponent className={`h-8 w-8 ${metric.textClass}`} />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default RevolutionaryMetricsDashboard;