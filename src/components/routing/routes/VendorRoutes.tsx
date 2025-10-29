import React from 'react';
import { Route } from 'react-router-dom';
import { ProtectedRoute, NonVendorRoute } from '../RouteWrappers';
import VendorTech from '@/pages/VendorTech';
import VendorDashboard from '@/pages/VendorDashboard';
import VendorDispatchPage from '@/pages/VendorDispatchPage';
import VendorAuth from '@/pages/VendorAuth';
import VendorShieldPro from '@/pages/VendorShieldPro';
import VendorTechAuth from '@/pages/VendorTechAuth';
import Vendors from '@/pages/Vendors';

export const VendorRoutes = () => (
  <>
    <Route path="/vendor-tech" element={<VendorTech />} />
    <Route path="/vendor-dashboard" element={<VendorDashboard />} />
    <Route path="/vendor-dispatch" element={
      <NonVendorRoute>
        <VendorDispatchPage />
      </NonVendorRoute>
    } />
    <Route path="/vendor-auth" element={<VendorAuth />} />
    <Route path="/vendor-tech-auth" element={<VendorTechAuth />} />
    <Route path="/vendorshield-pro" element={
      <ProtectedRoute>
        <VendorShieldPro />
      </ProtectedRoute>
    } />
    <Route path="/vendors" element={
      <NonVendorRoute>
        <Vendors />
      </NonVendorRoute>
    } />
  </>
);