
import React from 'react';
import PredictiveHeader from './predictive/PredictiveHeader';
import CostSavingsCard from './predictive/CostSavingsCard';
import EquipmentPredictionCard from './predictive/EquipmentPredictionCard';
import ModelPerformanceCard from './predictive/ModelPerformanceCard';
import PredictiveQuickActions from './predictive/PredictiveQuickActions';

const PredictiveDashboard = () => {
  const predictions = [
    {
      id: 1,
      equipment: 'HVAC Unit A-1',
      location: 'Building A, Rooftop',
      failureProbability: 85,
      timeToFailure: '14 days',
      estimatedCost: 2500,
      priority: 'urgent',
      factors: ['Vibration increase', 'Temperature spike', 'Energy consumption up 15%']
    },
    {
      id: 2,
      equipment: 'Elevator Motor B-2',
      location: 'Building B, Basement',
      failureProbability: 72,
      timeToFailure: '28 days',
      estimatedCost: 4500,
      priority: 'high',
      factors: ['Unusual noise patterns', 'Electrical fluctuations']
    },
    {
      id: 3,
      equipment: 'Boiler System C-1',
      location: 'Building C, Mechanical Room',
      failureProbability: 68,
      timeToFailure: '35 days',
      estimatedCost: 1800,
      priority: 'medium',
      factors: ['Pressure irregularities', 'Efficiency decline']
    }
  ];

  const costSavings = {
    preventiveCost: 8800,
    reactiveAvoidance: 15600,
    totalSavings: 6800
  };

  return (
    <div className="space-y-6">
      <PredictiveHeader />
      <CostSavingsCard costSavings={costSavings} />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EquipmentPredictionCard predictions={predictions} />
        <ModelPerformanceCard />
      </div>

      <PredictiveQuickActions />
    </div>
  );
};

export default PredictiveDashboard;
