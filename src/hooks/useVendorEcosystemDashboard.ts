import { useState, useEffect } from 'react';
import { dashboardVendors } from '@/data/dashboard-vendors';
import { VendorEcosystemMetrics, EmergencyModalState, DismissalState } from '@/types/vendor-ecosystem-dashboard';

export const useVendorEcosystemDashboard = () => {
  const [activeTab, setActiveTab] = useState('dispatch');
  const [dismissalState, setDismissalState] = useState<DismissalState>({
    headerCardDismissed: false,
    emergencyCardDismissed: false
  });
  
  // Emergency modal states
  const [emergencyModals, setEmergencyModals] = useState<EmergencyModalState>({
    showEmergencyDispatch: false,
    showPriorityAssignment: false,
    showAllHandsProtocol: false
  });

  // Load dismissed state from localStorage
  useEffect(() => {
    const savedHeaderState = localStorage.getItem('vendor-header-dismissed');
    const savedEmergencyState = localStorage.getItem('vendor-emergency-dismissed');
    
    setDismissalState({
      headerCardDismissed: savedHeaderState === 'true',
      emergencyCardDismissed: savedEmergencyState === 'true'
    });
  }, []);

  // Handle card dismissal
  const dismissHeaderCard = () => {
    setDismissalState(prev => ({ ...prev, headerCardDismissed: true }));
    localStorage.setItem('vendor-header-dismissed', 'true');
  };

  const dismissEmergencyCard = () => {
    setDismissalState(prev => ({ ...prev, emergencyCardDismissed: true }));
    localStorage.setItem('vendor-emergency-dismissed', 'true');
  };

  // Emergency modal handlers
  const openEmergencyModal = (modalType: keyof EmergencyModalState) => {
    setEmergencyModals(prev => ({ ...prev, [modalType]: true }));
  };

  const closeEmergencyModal = (modalType: keyof EmergencyModalState) => {
    setEmergencyModals(prev => ({ ...prev, [modalType]: false }));
  };

  // Calculate metrics from actual vendor data
  const metrics: VendorEcosystemMetrics = {
    availableVendors: dashboardVendors.filter(v => v.isActive).length,
    avgInSITE22Score: Math.round(dashboardVendors.reduce((sum, v) => sum + v.performance.overallScore, 0) / dashboardVendors.length),
    totalJobs: dashboardVendors.reduce((sum, v) => sum + v.performance.totalJobs, 0),
    estimatedSavings: Math.round(dashboardVendors.reduce((sum, v) => sum + v.performance.totalJobs, 0) * 50 * 0.124 / 1000)
  };

  return {
    activeTab,
    setActiveTab,
    dismissalState,
    emergencyModals,
    metrics,
    dismissHeaderCard,
    dismissEmergencyCard,
    openEmergencyModal,
    closeEmergencyModal
  };
};