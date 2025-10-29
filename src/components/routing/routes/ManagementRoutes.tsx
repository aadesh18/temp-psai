import React from 'react';
import { Route } from 'react-router-dom';
import { ProtectedRoute, NonVendorRoute } from '../RouteWrappers';
import DocumentIntelligenceCenter from '@/pages/DocumentIntelligenceCenter';
import LossManagement from '@/pages/LossManagement';
import LossControl from '@/pages/LossControl';
import InsuranceClaims from '@/pages/InsuranceClaims';
import InsuranceOptimization from '@/pages/InsuranceOptimization';
import Reports from '@/pages/Reports';
import AnalyticsEnginePage from '@/pages/AnalyticsEngine';
import RiskMapping from '@/pages/RiskMapping';
import LenderRiskAssessment from '@/pages/LenderRiskAssessment';
import SmartOperationsCalendar from '@/pages/SmartOperationsCalendar';
import Communications from '@/pages/Communications';
import Alerts from '@/pages/Alerts';
import CreateAlert from '@/pages/CreateAlert';
import Settings from '@/pages/Settings';

export const ManagementRoutes = () => (
  <>
    <Route path="/calendar" element={
      <ProtectedRoute>
        <SmartOperationsCalendar />
      </ProtectedRoute>
    } />
    <Route path="/documents" element={
      <ProtectedRoute>
        <DocumentIntelligenceCenter />
      </ProtectedRoute>
    } />
    <Route path="/lender-risk-assessment" element={
      <ProtectedRoute>
        <LenderRiskAssessment />
      </ProtectedRoute>
    } />
    <Route path="/communications/*" element={
      <NonVendorRoute>
        <Communications />
      </NonVendorRoute>
    } />
    <Route path="/alerts" element={
      <ProtectedRoute>
        <Alerts />
      </ProtectedRoute>
    } />
    <Route path="/alerts/create" element={
      <ProtectedRoute>
        <CreateAlert />
      </ProtectedRoute>
    } />
    <Route path="/losses/*" element={
      <ProtectedRoute>
        <LossManagement />
      </ProtectedRoute>
    } />
    <Route path="/loss-control/*" element={
      <ProtectedRoute>
        <LossControl />
      </ProtectedRoute>
    } />
    <Route path="/insurance/*" element={
      <ProtectedRoute>
        <InsuranceClaims />
      </ProtectedRoute>
    } />
    <Route path="/insurance-optimization/*" element={
      <ProtectedRoute>
        <InsuranceOptimization />
      </ProtectedRoute>
    } />
    <Route path="/reports/*" element={
      <ProtectedRoute>
        <Reports />
      </ProtectedRoute>
    } />
    <Route path="/analytics-engine" element={
      <ProtectedRoute>
        <AnalyticsEnginePage />
      </ProtectedRoute>
    } />
    <Route path="/risk-mapping" element={
      <ProtectedRoute>
        <RiskMapping />
      </ProtectedRoute>
    } />
    <Route path="/settings/*" element={
      <ProtectedRoute>
        <Settings />
      </ProtectedRoute>
    } />
  </>
);