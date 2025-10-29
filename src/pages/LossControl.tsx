
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LossControlDashboard from '@/components/loss-control/LossControlDashboard';
import FEMACompliance from '@/components/loss-control/FEMACompliance';
import NFPACompliance from '@/components/loss-control/NFPACompliance';
import WildfireCompliance from '@/components/loss-control/WildfireCompliance';
import PremiumCalculator from '@/components/loss-control/PremiumCalculator';
import RiskAssessment from '@/components/loss-control/RiskAssessment';
import ComplianceReports from '@/components/loss-control/ComplianceReports';

const LossControl = () => (
  <Routes>
    <Route index element={<LossControlDashboard />} />
    <Route path="fema" element={<FEMACompliance />} />
    <Route path="nfpa" element={<NFPACompliance />} />
    <Route path="wildfire" element={<WildfireCompliance />} />
    <Route path="calculator" element={<PremiumCalculator />} />
    <Route path="assessment" element={<RiskAssessment />} />
    <Route path="reports" element={<ComplianceReports />} />
  </Routes>
);

export default LossControl;
