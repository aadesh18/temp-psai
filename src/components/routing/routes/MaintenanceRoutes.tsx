import React from 'react';
import { Route } from 'react-router-dom';
import { NonVendorRoute } from '../RouteWrappers';
import MaintenanceDashboard from '@/pages/MaintenanceDashboard';
import MaintenanceAuth from '@/pages/MaintenanceAuth';
import Maintenance from '@/pages/Maintenance';
import WorkOrders from '@/pages/WorkOrders';

export const MaintenanceRoutes = () => (
  <>
    <Route path="/maintenance-team" element={<MaintenanceDashboard />} />
    <Route path="/maintenance-dashboard" element={<MaintenanceDashboard />} />
    <Route path="/maintenance-auth" element={<MaintenanceAuth />} />
    <Route path="/maintenance/*" element={
      <NonVendorRoute>
        <Maintenance />
      </NonVendorRoute>
    } />
    <Route path="/work-orders/*" element={
      <NonVendorRoute>
        <WorkOrders />
      </NonVendorRoute>
    } />
  </>
);