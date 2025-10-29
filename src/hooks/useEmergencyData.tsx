import { useState, useEffect } from 'react';

export interface EmergencyEvent {
  id: string;
  type: 'fire' | 'flood' | 'power' | 'security' | 'weather' | 'medical';
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  propertyId: string;
  startTime: string;
  status: 'active' | 'contained' | 'resolved';
  aiRecommendations: string[];
  currentStep: number;
  totalSteps: number;
  estimatedResolutionTime: string;
  vendorsDispatched: number;
  insuranceNotified: boolean;
  costEstimate: string;
  businessImpact: 'minimal' | 'moderate' | 'severe';
}

export interface AIInsights {
  riskLevel: string;
  weatherAlerts: number;
  vendorAvailability: string;
  predictedCosts: string;
  timeToResolution: string;
  preventionScore: number;
  responseEfficiency: number;
}

export interface EmergencyMetrics {
  responseTimeImprovement: number;
  costReduction: number;
  claimsProcessingSpeedup: number;
  vendorEfficiencyGain: number;
  businessContinuityScore: number;
}

export const useEmergencyData = () => {
  const [activeEmergencies, setActiveEmergencies] = useState<EmergencyEvent[]>([
    {
      id: 'emr-001',
      type: 'flood',
      severity: 'critical',
      location: 'Sunset Towers - Building A, Floor 2, Units 201-205',
      propertyId: 'prop-1',
      startTime: new Date().toISOString(),
      status: 'active',
      aiRecommendations: [
        'Water shutoff completed - proceed to extraction',
        'Deploy emergency restoration team (ETA: 12 min)',
        'Initiate insurance documentation protocol',
        'Activate tenant relocation procedures'
      ],
      currentStep: 3,
      totalSteps: 8,
      estimatedResolutionTime: '4-6 hours',
      vendorsDispatched: 2,
      insuranceNotified: true,
      costEstimate: '$15,000 - $25,000',
      businessImpact: 'moderate'
    }
  ]);

  const [aiInsights, setAiInsights] = useState<AIInsights>({
    riskLevel: 'medium',
    weatherAlerts: 2,
    vendorAvailability: 'good',
    predictedCosts: '$15,000 - $25,000',
    timeToResolution: '4-6 hours',
    preventionScore: 87,
    responseEfficiency: 94
  });

  const [emergencyMetrics, setEmergencyMetrics] = useState<EmergencyMetrics>({
    responseTimeImprovement: 78,
    costReduction: 45,
    claimsProcessingSpeedup: 85,
    vendorEfficiencyGain: 52,
    businessContinuityScore: 91
  });

  useEffect(() => {
    // Simulate AI real-time updates
    const interval = setInterval(() => {
      setAiInsights(prev => ({
        ...prev,
        responseEfficiency: Math.min(100, prev.responseEfficiency + Math.floor(Math.random() * 3)),
        timeToResolution: `${Math.floor(Math.random() * 4) + 3}-${Math.floor(Math.random() * 3) + 5} hours`
      }));
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const updateEmergencyStep = (emergencyId: string) => {
    setActiveEmergencies(prev => prev.map(emergency => 
      emergency.id === emergencyId 
        ? { ...emergency, currentStep: Math.min(emergency.totalSteps, emergency.currentStep + 1) }
        : emergency
    ));
  };

  return {
    activeEmergencies,
    aiInsights,
    emergencyMetrics,
    updateEmergencyStep
  };
};