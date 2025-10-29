
import React, { useState } from 'react';
import LossControlHeader from './components/LossControlHeader';
import LossControlMetrics from './components/LossControlMetrics';
import ComplianceOverview from './components/ComplianceOverview';
import FeaturesGrid from './components/FeaturesGrid';
import ComplianceAlerts from './components/ComplianceAlerts';
import InsurancePartnership from './components/InsurancePartnership';

const LossControlDashboard = () => {
  const [complianceScore] = useState(87);
  const [potentialSavings] = useState(24500);
  const [certificationsCount] = useState(8);

  return (
    <div className="space-y-8">
      <LossControlHeader />
      
      <LossControlMetrics 
        complianceScore={complianceScore}
        potentialSavings={potentialSavings}
        certificationsCount={certificationsCount}
      />
      
      <ComplianceOverview complianceScore={complianceScore} />
      
      <FeaturesGrid />
      
      <ComplianceAlerts />
      
      <InsurancePartnership />
    </div>
  );
};

export default LossControlDashboard;
