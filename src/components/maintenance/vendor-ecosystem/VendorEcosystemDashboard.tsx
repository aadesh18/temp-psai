
import React from 'react';
import { useVendorEcosystemDashboard } from '@/hooks/useVendorEcosystemDashboard';
import VendorEcosystemHeader from '@/components/vendor-ecosystem-dashboard/VendorEcosystemHeader';
import VendorMetricsDashboard from '@/components/vendor-ecosystem-dashboard/VendorMetricsDashboard';
import VendorDashboardTabs from '@/components/vendor-ecosystem-dashboard/VendorDashboardTabs';
import EmergencyResponsePanel from '@/components/vendor-ecosystem-dashboard/EmergencyResponsePanel';
import EmergencyModals from '@/components/vendor-ecosystem-dashboard/EmergencyModals';

const VendorEcosystemDashboard: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    dismissalState,
    emergencyModals,
    metrics,
    dismissHeaderCard,
    dismissEmergencyCard,
    openEmergencyModal,
    closeEmergencyModal
  } = useVendorEcosystemDashboard();

  return (
    <div className="space-y-6">
      {/* Header */}
      {!dismissalState.headerCardDismissed && (
        <VendorEcosystemHeader onDismiss={dismissHeaderCard} />
      )}

      {/* Key Metrics Dashboard */}
      <VendorMetricsDashboard metrics={metrics} />

      {/* Main Dashboard Tabs */}
      <VendorDashboardTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Emergency Response Panel */}
      {!dismissalState.emergencyCardDismissed && (
        <EmergencyResponsePanel 
          onDismiss={dismissEmergencyCard} 
          onOpenModal={openEmergencyModal} 
        />
      )}

      {/* Emergency Modals */}
      <EmergencyModals modals={emergencyModals} onCloseModal={closeEmergencyModal} />
    </div>
  );
};

export default VendorEcosystemDashboard;
