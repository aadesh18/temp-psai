import React from 'react';
import { AIDispatchEngineProps } from '@/types/ai-dispatch';
import { useAIDispatch } from '@/hooks/useAIDispatch';
import AIStatusMetrics from '@/components/ai-dispatch/AIStatusMetrics';
import RecommendationsList from '@/components/ai-dispatch/RecommendationsList';

const AIDispatchEngine: React.FC<AIDispatchEngineProps> = ({ metrics, onPredictiveAlert }) => {
  const {
    recommendations,
    isAnalyzing,
    dispatchQueue,
    handleDispatchVendor,
    handlePrePositionVendor
  } = useAIDispatch(onPredictiveAlert);

  return (
    <div className="space-y-6">
      <AIStatusMetrics metrics={metrics} dispatchQueue={dispatchQueue} />
      <RecommendationsList
        recommendations={recommendations}
        isAnalyzing={isAnalyzing}
        onDispatch={handleDispatchVendor}
        onPrePosition={handlePrePositionVendor}
      />
    </div>
  );
};

export default AIDispatchEngine;