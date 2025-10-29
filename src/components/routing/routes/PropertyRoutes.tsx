import React from 'react';
import { Route } from 'react-router-dom';
import { ProtectedRoute, NonVendorRoute } from '../RouteWrappers';
import Properties from '@/pages/Properties';
import PropertyView from '@/pages/PropertyView';
import AddProperty from '@/pages/AddProperty';
import DocumentVaultPage from '@/pages/DocumentVault';

export const PropertyRoutes = () => (
  <>
    <Route path="/properties" element={
      <NonVendorRoute>
        <Properties />
      </NonVendorRoute>
    } />
    <Route path="/properties/add" element={
      <ProtectedRoute>
        <AddProperty />
      </ProtectedRoute>
    } />
    <Route path="/properties/:id" element={
      <ProtectedRoute>
        <PropertyView />
      </ProtectedRoute>
    } />
    <Route path="/properties/:propertyId/documents" element={
      <ProtectedRoute>
        <DocumentVaultPage />
      </ProtectedRoute>
    } />
  </>
);