import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import Layout from '@/components/layout/Layout';

// Protected Route Wrapper with loading state
export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingSpinner size="lg" message="Checking authentication..." />
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/" replace />;
  }
  
  return <Layout>{children}</Layout>;
};

// Vendor-Only Route Wrapper with loading state - Mobile PWA Only
export const VendorOnlyRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingSpinner size="lg" message="Loading vendor access..." />
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/vendor-auth" replace />;
  }
  
  // Only allow legacy vendor users to access vendor routes
  if (user.role === 'vendor_tech' || user.role === 'vendor_admin' || user.role === 'vendor_manager') {
    return <>{children}</>;
  }
  
  // Redirect non-vendor users to dashboard
  return <Navigate to="/dashboard" replace />;
};

// Maintenance-Only Route Wrapper with loading state - Mobile PWA Only
export const MaintenanceOnlyRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingSpinner size="lg" message="Loading maintenance access..." />
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/" replace />;
  }
  
  // Only allow maintenance users to access maintenance routes
  if (['maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director'].includes(user.role)) {
    return <>{children}</>;
  }
  
  // Redirect non-maintenance users to dashboard
  return <Navigate to="/dashboard" replace />;
};

// Non-Vendor Route Wrapper with loading state - Desktop/Tablet/Mobile Compatible
export const NonVendorRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingSpinner size="lg" message="Loading platform access..." />
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/" replace />;
  }
  
  // Exclude mobile-only app users from main platform
  const mobileOnlyRoles = [
    'vendor_tech', 'vendor_admin', 'vendor_manager', // Vendor Tech Mobile PWA
    'maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director' // Maintenance Mobile PWA
  ];
  
  if (!mobileOnlyRoles.includes(user.role)) {
    return <Layout>{children}</Layout>;
  }
  
  // Legacy vendor users should not access main platform - redirect to mobile app
  if (user.role === 'vendor_tech' || user.role === 'vendor_admin' || user.role === 'vendor_manager') {
    return <Navigate to="/vendor-tech" replace />;
  }
  
  // Maintenance users should not access main platform - redirect to mobile app  
  if (['maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director'].includes(user.role)) {
    return <Navigate to="/maintenance-team" replace />;
  }
  
  // Fallback redirect
  return <Navigate to="/dashboard" replace />;
};