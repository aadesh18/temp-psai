
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';

interface PropertyRiskScoreCardProps {
  score: number;
  confidenceLevel: number;
  trend?: 'up' | 'down' | 'stable';
  lastUpdated: string;
  className?: string;
}

const PropertyRiskScoreCard: React.FC<PropertyRiskScoreCardProps> = ({
  score,
  confidenceLevel,
  trend = 'stable',
  lastUpdated,
  className = ''
}) => {
  const getScoreColor = (score: number) => {
    if (score >= 750) return 'text-green-600';
    if (score >= 650) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreGrade = (score: number) => {
    if (score >= 800) return 'Excellent';
    if (score >= 750) return 'Very Good';
    if (score >= 700) return 'Good';
    if (score >= 650) return 'Fair';
    if (score >= 600) return 'Poor';
    return 'Very Poor';
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-5 w-5 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-5 w-5 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <Card className={`shadow-3d-red hover:shadow-3d-red-hover transition-all duration-300 ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold text-white">Property Risk Score</CardTitle>
          {trend !== 'stable' && getTrendIcon()}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <div className={`text-6xl font-bold ${getScoreColor(score)} mb-2`}>
            {score}
          </div>
          <div className="text-sm text-gray-400 mb-1">300-850 Scale</div>
          <Badge variant="outline" className="text-white border-white/30">
            {getScoreGrade(score)}
          </Badge>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-300">Confidence Level</span>
            <span className="text-sm font-medium text-white">{confidenceLevel}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${confidenceLevel}%` }}
            />
          </div>
        </div>

        <div className="pt-2 border-t border-gray-700">
          <div className="flex items-center text-xs text-gray-400">
            <span>Last updated: {new Date(lastUpdated).toLocaleDateString()}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PropertyRiskScoreCard;
