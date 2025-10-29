import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, Activity } from 'lucide-react';
import { PredictiveRecommendation } from '@/types/ai-dispatch';
import RecommendationCard from './RecommendationCard';
import AIAnalyzingState from './AIAnalyzingState';

interface RecommendationsListProps {
  recommendations: PredictiveRecommendation[];
  isAnalyzing: boolean;
  onDispatch: (recommendation: PredictiveRecommendation) => void;
  onPrePosition: (recommendation: PredictiveRecommendation) => void;
}

const RecommendationsList: React.FC<RecommendationsListProps> = ({
  recommendations,
  isAnalyzing,
  onDispatch,
  onPrePosition
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-blue-400" />
          AI-Powered Vendor Recommendations
          {isAnalyzing && <Activity className="h-4 w-4 text-blue-400 animate-spin" />}
        </CardTitle>
        <p className="text-muted-foreground">
          Advanced machine learning algorithms analyzing vendor performance, location, and predictive patterns
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {isAnalyzing ? (
          <AIAnalyzingState />
        ) : (
          recommendations.map((rec, index) => (
            <RecommendationCard
              key={rec.id}
              recommendation={rec}
              index={index}
              onDispatch={onDispatch}
              onPrePosition={onPrePosition}
            />
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default RecommendationsList;