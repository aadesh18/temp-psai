import React from 'react';
import { Navigate } from 'react-router-dom';
import VendorTechnicianApp from '@/components/vendor/VendorTechnicianApp';
import RouteBasedLogin from '@/components/auth/RouteBasedLogin';
import { useStandaloneAuth } from '@/hooks/useStandaloneAuth';
import { UserRole } from '@/types/user';

const VendorTech: React.FC = () => {
  const { 
    user, 
    loading, 
    isAuthenticated, 
    hasRequiredRole 
  } = useStandaloneAuth({
    requiredRoles: [
      'vendor_tech' as UserRole,
      'vendor_admin' as UserRole,
      'vendor_manager' as UserRole
    ],
    redirectPath: '/vendor-dashboard',
    storageKey: 'vendorTechUser' // Use same key as VendorDashboard
  });
  
  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto mb-2"></div>
          <p>Loading VendorShield Pro...</p>
        </div>
      </div>
    );
  }

  // Show login form if not authenticated or doesn't have required role
  if (!isAuthenticated || !hasRequiredRole) {
    return <RouteBasedLogin targetRole="vendor_tech" appName="VendorShield Pro" />;
  }

  // If authenticated, redirect to dashboard
  return <Navigate to="/vendor-dashboard" replace />;
};

export default VendorTech;