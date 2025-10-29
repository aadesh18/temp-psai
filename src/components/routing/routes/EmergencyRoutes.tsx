import React from 'react';
import { Route } from 'react-router-dom';
import { ProtectedRoute } from '../RouteWrappers';
import EmergencyPlans from '@/pages/EmergencyPlans';
import EmergencyPlanView from '@/pages/EmergencyPlanView';
import EmergencyResponse from '@/pages/EmergencyResponse';
import EmergencyPlanBuilderPage from '@/pages/EmergencyPlanBuilder';

export const EmergencyRoutes = () => (
  <>
    <Route path="/emergency-plans" element={
      <ProtectedRoute>
        <EmergencyPlans />
      </ProtectedRoute>
    } />
    <Route path="/emergency-plans/:id" element={
      <ProtectedRoute>
        <EmergencyPlanView />
      </ProtectedRoute>
    } />
    <Route path="/emergency-response" element={
      <ProtectedRoute>
        <EmergencyResponse />
      </ProtectedRoute>
    } />
    <Route path="/emergency-plan-builder" element={
      <ProtectedRoute>
        <EmergencyPlanBuilderPage />
      </ProtectedRoute>
    } />
  </>
);