import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { VendorOnlyRoute, MaintenanceOnlyRoute } from './RouteWrappers';
import Layout from '@/components/layout/Layout';
import AppRoutes from './AppRoutes';
import ErrorBoundary from '@/components/ui/error-boundary';

// Standalone app imports
import VendorTechnicianApp from '@/components/vendor/VendorTechnicianApp';
import MaintenanceTeam from '@/pages/MaintenanceTeam';
import MaintenanceAuth from '@/pages/MaintenanceAuth';
import VendorAuth from '@/pages/VendorAuth';
import VendorTechAuth from '@/pages/VendorTechAuth';
import VendorShieldProAuth from '@/pages/VendorShieldProAuth';
import RouteBasedLogin from '@/components/auth/RouteBasedLogin';
import VendorDashboard from '@/pages/VendorDashboard';
import VendorTech from '@/pages/VendorTech';

const StandaloneRoutes = () => {
  return (
    <ErrorBoundary>
      <Routes>
        {/* Standalone Vendor Routes - No Main Layout */}
        <Route path="/vendor-tech" element={<VendorTech />} />
        <Route path="/vendor-dashboard" element={<VendorDashboard />} />
        
        {/* Direct Access Routes - Show branded login or redirect to app */}
        <Route path="/maintenance-team" element={
          <RouteBasedLogin targetRole="maintenance_tech" appName="MaintShield" />
        } />
        
        {/* Legacy Auth Routes - No Layout */}
        <Route path="/vendor-auth" element={<VendorAuth />} />
        <Route path="/maintenance-auth" element={<MaintenanceAuth />} />
        <Route path="/vendor-tech-auth" element={<VendorTechAuth />} />
        <Route path="/vendorshield-pro-auth" element={<VendorShieldProAuth />} />
        
        {/* All Other Routes with Layout and Error Boundary */}
        <Route path="/*" element={
          <Layout>
            <ErrorBoundary>
              <AppRoutes />
            </ErrorBoundary>
          </Layout>
        } />
      </Routes>
    </ErrorBoundary>
  );
};

export default StandaloneRoutes;