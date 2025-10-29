
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

interface RiskBreakdownChartProps {
  scoreBreakdown: {
    structuralRisk: number;
    maintenanceRisk: number;
    complianceRisk: number;
    locationRisk: number;
    marketRisk: number;
  };
  className?: string;
}

const RiskBreakdownChart: React.FC<RiskBreakdownChartProps> = ({
  scoreBreakdown,
  className = ''
}) => {
  const riskComponents = [
    { 
      name: 'Structural Risk', 
      value: scoreBreakdown.structuralRisk, 
      icon: '🏗️',
      description: 'Building condition and structural integrity'
    },
    { 
      name: 'Maintenance Risk', 
      value: scoreBreakdown.maintenanceRisk, 
      icon: '🔧',
      description: 'Preventive maintenance and system upkeep'
    },
    { 
      name: 'Compliance Risk', 
      value: scoreBreakdown.complianceRisk, 
      icon: '📋',
      description: 'Regulatory compliance and certifications'
    },
    { 
      name: 'Location Risk', 
      value: scoreBreakdown.locationRisk, 
      icon: '📍',
      description: 'Geographic and environmental factors'
    },
    { 
      name: 'Market Risk', 
      value: scoreBreakdown.marketRisk, 
      icon: '📈',
      description: 'Market conditions and economic factors'
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'bg-green-500';
    if (score >= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getScoreBadgeVariant = (score: number) => {
    if (score >= 85) return 'default';
    if (score >= 70) return 'secondary';
    return 'destructive';
  };

  return (
    <Card className={`shadow-3d hover:shadow-3d-hover transition-all duration-300 ${className}`}>
      <CardHeader>
        <CardTitle className="text-lg font-bold text-white">Risk Component Analysis</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {riskComponents.map((component, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-xl">{component.icon}</span>
                <div>
                  <div className="font-medium text-white text-sm">
                    {component.name}
                  </div>
                  <div className="text-xs text-gray-400">
                    {component.description}
                  </div>
                </div>
              </div>
              <Badge variant={getScoreBadgeVariant(component.value)}>
                {component.value}
              </Badge>
            </div>
            <Progress 
              value={component.value} 
              className="h-2"
              style={{
                '--progress-background': getScoreColor(component.value)
              } as React.CSSProperties}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default RiskBreakdownChart;
