import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Clock, 
  TrendingUp,
  CheckCircle,
  Zap
} from 'lucide-react';
import { PredictiveRecommendation } from '@/types/ai-dispatch';

interface RecommendationCardProps {
  recommendation: PredictiveRecommendation;
  index: number;
  onDispatch: (recommendation: PredictiveRecommendation) => void;
  onPrePosition: (recommendation: PredictiveRecommendation) => void;
}

const RecommendationCard: React.FC<RecommendationCardProps> = ({
  recommendation,
  index,
  onDispatch,
  onPrePosition
}) => {
  const getBorderColor = (index: number) => {
    switch (index) {
      case 0: return 'border-l-green-500';
      case 1: return 'border-l-blue-500';
      default: return 'border-l-orange-500';
    }
  };

  const getRankColor = (index: number) => {
    switch (index) {
      case 0: return 'bg-green-500/20 text-green-400';
      case 1: return 'bg-blue-500/20 text-blue-400';
      default: return 'bg-orange-500/20 text-orange-400';
    }
  };

  return (
    <Card className={`border-l-4 ${getBorderColor(index)}`}>
      <CardContent className="p-4">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${getRankColor(index)}`}>
              {index + 1}
            </div>
            <div>
              <h3 className="font-semibold text-lg">{recommendation.vendorName}</h3>
              <p className="text-sm text-muted-foreground">Confidence: {recommendation.confidence}%</p>
            </div>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button
              onClick={() => onPrePosition(recommendation)}
              variant="outline"
              size="sm"
              className="flex-1 sm:flex-none"
            >
              <MapPin className="h-4 w-4 mr-1" />
              Pre-Position
            </Button>
            <Button
              onClick={() => onDispatch(recommendation)}
              className="bg-blue-600 hover:bg-blue-700 flex-1 sm:flex-none"
              size="sm"
            >
              <Zap className="h-4 w-4 mr-1" />
              Dispatch Now
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-blue-400" />
            <span className="text-sm">{recommendation.estimatedArrival}</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-green-400" />
            <span className="text-sm">{recommendation.costOptimization}% savings</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-purple-400" />
            <span className="text-sm">{recommendation.preventionPotential}% prevention</span>
          </div>
          <Badge variant="outline" className="w-fit">
            AI Confidence: {recommendation.confidence}%
          </Badge>
        </div>
        
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">AI Reasoning:</p>
          <ul className="space-y-1">
            {recommendation.reasons.map((reason, idx) => (
              <li key={idx} className="text-sm flex items-start gap-2">
                <CheckCircle className="h-3 w-3 text-green-400 mt-0.5 flex-shrink-0" />
                {reason}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecommendationCard;