
import React from 'react';
import InsuranceOptimizationHighlight from '@/components/dashboard/InsuranceOptimizationHighlight';
import InsuranceHeader from './components/InsuranceHeader';
import InsuranceMetricsGrid from './components/InsuranceMetricsGrid';
import InsuranceQuickActions from './components/InsuranceQuickActions';
import InsuranceFeaturesGrid from './components/InsuranceFeaturesGrid';
import InsuranceDifferentiation from './components/InsuranceDifferentiation';

const InsuranceOptimizationDashboard = () => {
  const claimReadinessScore = 847;
  const documentsStored = 247;
  const activeCompliance = 12;
  const avgPayoutIncrease = 23;

  return (
    <div className="space-y-8">
      <InsuranceOptimizationHighlight />
      
      <InsuranceHeader />
      
      <InsuranceMetricsGrid 
        claimReadinessScore={claimReadinessScore}
        documentsStored={documentsStored}
        avgPayoutIncrease={avgPayoutIncrease}
        activeCompliance={activeCompliance}
      />
      
      <InsuranceQuickActions />
      
      <InsuranceFeaturesGrid 
        claimReadinessScore={claimReadinessScore}
        documentsStored={documentsStored}
        activeCompliance={activeCompliance}
      />
      
      <InsuranceDifferentiation />
    </div>
  );
};

export default InsuranceOptimizationDashboard;
