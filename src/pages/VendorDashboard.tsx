import React from 'react';
import { Navigate } from 'react-router-dom';
import VendorTechnicianApp from '@/components/vendor/VendorTechnicianApp';
import StandaloneAuthGuard from '@/components/routing/StandaloneAuthGuard';
import { useStandaloneAuth } from '@/hooks/useStandaloneAuth';
import { UserRole } from '@/types/user';

const VendorDashboard: React.FC = () => {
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
    redirectPath: '/vendor-tech',
    storageKey: 'vendorTechUser' // Use the correct storage key
  });
  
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

  if (!isAuthenticated || !hasRequiredRole || !user) {
    return <Navigate to="/vendor-tech" replace />;
  }

  return <VendorTechnicianApp user={user} />;
};

export default VendorDashboard;