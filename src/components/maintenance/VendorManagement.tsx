
import React from 'react';
import VendorEcosystemDashboard from './vendor-ecosystem/VendorEcosystemDashboard';
import VendorManagementHeader from './vendor-management/VendorManagementHeader';

const VendorManagement = () => {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <VendorManagementHeader />

      {/* Main Dashboard */}
      <VendorEcosystemDashboard />
    </div>
  );
};

export default VendorManagement;
