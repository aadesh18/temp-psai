import React from 'react';
import { Route } from 'react-router-dom';
import { ProtectedRoute } from '../RouteWrappers';
import AIPredictiveMaintenanceHub from '@/components/ai/AIPredictiveMaintenanceHub';
import AIVendorDispatchIntelligence from '@/components/ai/AIVendorDispatchIntelligence';
import IoTIntegrationHub from '@/components/ai/IoTIntegrationHub';

export const AIRoutes = () => (
  <>
    <Route path="/ai-predictive-maintenance" element={
      <ProtectedRoute>
        <AIPredictiveMaintenanceHub />
      </ProtectedRoute>
    } />
    <Route path="/ai-vendor-dispatch" element={
      <ProtectedRoute>
        <AIVendorDispatchIntelligence />
      </ProtectedRoute>
    } />
    <Route path="/iot-hub" element={
      <ProtectedRoute>
        <IoTIntegrationHub />
      </ProtectedRoute>
    } />
  </>
);