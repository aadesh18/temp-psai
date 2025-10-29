
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingDown, Award, CheckCircle, Shield } from 'lucide-react';

interface MetricData {
  label: string;
  value: string;
  trend: string;
  icon: React.ComponentType<any>;
  color: string;
}

interface LossControlMetricsProps {
  complianceScore: number;
  potentialSavings: number;
  certificationsCount: number;
}

const LossControlMetrics = ({ 
  complianceScore, 
  potentialSavings, 
  certificationsCount 
}: LossControlMetricsProps) => {
  const keyMetrics: MetricData[] = [
    { label: 'Compliance Score', value: `${complianceScore}%`, trend: '+12%', icon: Award, color: 'text-blue-400' },
    { label: 'Annual Savings', value: `$${(potentialSavings / 1000).toFixed(1)}K`, trend: '+18%', icon: TrendingDown, color: 'text-green-400' },
    { label: 'Certifications', value: certificationsCount.toString(), trend: '+3', icon: CheckCircle, color: 'text-purple-400' },
    { label: 'Risk Reduction', value: '47%', trend: '+8%', icon: Shield, color: 'text-orange-400' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {keyMetrics.map((metric, index) => (
        <Card key={index} className="shadow-3d hover:shadow-3d-hover transition-all duration-300 transform hover:-translate-y-1">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-300">{metric.label}</p>
                <p className="text-3xl font-bold text-white mb-1">{metric.value}</p>
                <p className="text-xs text-green-400 flex items-center gap-1">
                  <TrendingDown className="h-3 w-3" />
                  {metric.trend}
                </p>
              </div>
              <metric.icon className={`h-8 w-8 ${metric.color}`} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default LossControlMetrics;
