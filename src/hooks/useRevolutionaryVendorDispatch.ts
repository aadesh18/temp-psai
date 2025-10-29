import { useState, useEffect } from 'react';
import { VendorDispatchMetrics } from '@/types/revolutionary-vendor-dispatch';
import { toast } from 'sonner';

export const useRevolutionaryVendorDispatch = () => {
  const [activeTab, setActiveTab] = useState('ai-dispatch');
  const [isLiveMode, setIsLiveMode] = useState(true);
  const [metrics, setMetrics] = useState<VendorDispatchMetrics>({
    totalVendors: 47,
    activeDispatches: 12,
    avgResponseTime: 4.2,
    predictedSavings: 127400,
    preventedIncidents: 23,
    aiAccuracy: 97.8
  });

  // Real-time metrics updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (isLiveMode) {
        setMetrics(prev => ({
          ...prev,
          activeDispatches: Math.max(0, prev.activeDispatches + (Math.random() > 0.7 ? 1 : -1)),
          avgResponseTime: Math.max(1, prev.avgResponseTime + (Math.random() - 0.5) * 0.5),
          aiAccuracy: Math.min(100, Math.max(90, prev.aiAccuracy + (Math.random() - 0.5) * 2))
        }));
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isLiveMode]);

  const handleEmergencyDispatch = () => {
    toast.success('Emergency dispatch protocol activated');
  };

  const handlePredictiveAlert = (alert: any) => {
    toast.info(`Predictive alert: ${alert.message}`);
  };

  return {
    activeTab,
    setActiveTab,
    isLiveMode,
    setIsLiveMode,
    metrics,
    handleEmergencyDispatch,
    handlePredictiveAlert
  };
};