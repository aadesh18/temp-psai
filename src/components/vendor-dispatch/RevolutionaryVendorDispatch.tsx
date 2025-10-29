import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRevolutionaryVendorDispatch } from '@/hooks/useRevolutionaryVendorDispatch';
import RevolutionaryHeader from '@/components/revolutionary-vendor-dispatch/RevolutionaryHeader';
import RevolutionaryMetricsDashboard from '@/components/revolutionary-vendor-dispatch/RevolutionaryMetricsDashboard';
import RevolutionaryTabs from '@/components/revolutionary-vendor-dispatch/RevolutionaryTabs';

interface RevolutionaryVendorDispatchProps {
  embedded?: boolean; // Optional prop to hide header when embedded in other layouts
}

const RevolutionaryVendorDispatch: React.FC<RevolutionaryVendorDispatchProps> = ({ embedded = false }) => {
  const { user } = useAuth();
  const {
    activeTab,
    setActiveTab,
    isLiveMode,
    setIsLiveMode,
    metrics,
    handleEmergencyDispatch,
    handlePredictiveAlert
  } = useRevolutionaryVendorDispatch();

  return (
    <div className={embedded ? "space-y-6" : "space-y-8"}>
      {/* Revolutionary Header - Hidden when embedded in Command Center */}
      {!embedded && (
        <RevolutionaryHeader
          isLiveMode={isLiveMode}
          onToggleLiveMode={() => setIsLiveMode(!isLiveMode)}
          onEmergencyDispatch={handleEmergencyDispatch}
        />
      )}

      {/* Revolutionary Metrics Dashboard */}
      <RevolutionaryMetricsDashboard metrics={metrics} />

      {/* Revolutionary Platform Tabs */}
      <RevolutionaryTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        metrics={metrics}
        onPredictiveAlert={handlePredictiveAlert}
      />
    </div>
  );
};

export default RevolutionaryVendorDispatch;