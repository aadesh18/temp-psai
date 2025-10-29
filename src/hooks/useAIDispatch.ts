import { useState, useEffect } from 'react';
import { PredictiveRecommendation, PredictiveAlert } from '@/types/ai-dispatch';
import { mockRecommendations } from '@/data/ai-dispatch-mock-data';
import { toast } from 'sonner';

export const useAIDispatch = (onPredictiveAlert: (alert: PredictiveAlert) => void) => {
  const [recommendations, setRecommendations] = useState<PredictiveRecommendation[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dispatchQueue, setDispatchQueue] = useState(7);

  useEffect(() => {
    const analyzeAndRecommend = () => {
      setIsAnalyzing(true);
      
      setTimeout(() => {
        setRecommendations(mockRecommendations);
        setIsAnalyzing(false);
      }, 2500);
    };

    analyzeAndRecommend();
    
    // Set up interval for continuous analysis
    const interval = setInterval(analyzeAndRecommend, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const handleDispatchVendor = (recommendation: PredictiveRecommendation) => {
    toast.success(`Dispatching ${recommendation.vendorName} - ETA: ${recommendation.estimatedArrival}`);
    
    // Simulate dispatch process
    setDispatchQueue(prev => prev + 1);
    
    // Trigger predictive alert
    onPredictiveAlert({
      message: `AI dispatch initiated for ${recommendation.vendorName}`,
      confidence: recommendation.confidence,
      savings: recommendation.costOptimization
    });
  };

  const handlePrePositionVendor = (recommendation: PredictiveRecommendation) => {
    toast.info(`Pre-positioning ${recommendation.vendorName} based on predictive analytics`);
  };

  return {
    recommendations,
    isAnalyzing,
    dispatchQueue,
    handleDispatchVendor,
    handlePrePositionVendor
  };
};