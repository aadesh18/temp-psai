
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import InsuranceOptimizationDashboard from '@/components/insurance/InsuranceOptimizationDashboard';
import ClaimReadinessScore from '@/components/insurance/ClaimReadinessScore';
import AIDocumentLocker from '@/components/insurance/AIDocumentLocker';
import ClaimTriggerProtocol from '@/components/insurance/ClaimTriggerProtocol';
import AdjusterPortal from '@/components/insurance/AdjusterPortal';
import RepairEstimator from '@/components/insurance/RepairEstimator';
import ComplianceWatchdog from '@/components/insurance/ComplianceWatchdog';
import BenchmarkDashboard from '@/components/insurance/BenchmarkDashboard';

const InsuranceOptimization = () => (
  <Routes>
    <Route index element={<InsuranceOptimizationDashboard />} />
    <Route path="claim-readiness" element={<ClaimReadinessScore />} />
    <Route path="document-locker" element={<AIDocumentLocker />} />
    <Route path="claim-trigger" element={<ClaimTriggerProtocol />} />
    <Route path="adjuster-portal" element={<AdjusterPortal />} />
    <Route path="repair-estimator" element={<RepairEstimator />} />
    <Route path="compliance" element={<ComplianceWatchdog />} />
    <Route path="benchmark" element={<BenchmarkDashboard />} />
  </Routes>
);

export default InsuranceOptimization;
