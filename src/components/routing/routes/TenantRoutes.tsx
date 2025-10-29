import React from 'react';
import { Route } from 'react-router-dom';
import { NonVendorRoute } from '../RouteWrappers';
import TenantAuth from '@/pages/TenantAuth';
import TenantApp from '@/pages/TenantApp';
import TenantEngagement from '@/pages/TenantEngagement';

export const TenantRoutes = () => (
  <>
    <Route path="/tenant-auth" element={<TenantAuth />} />
    <Route path="/tenant" element={<TenantApp />} />
    <Route path="/tenant-engagement" element={
      <NonVendorRoute>
        <TenantEngagement />
      </NonVendorRoute>
    } />
  </>
);