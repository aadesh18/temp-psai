import React from 'react';
import { Navigate } from 'react-router-dom';

interface RoleBasedRedirectProps {
  user: any;
}

export const RoleBasedRedirect: React.FC<RoleBasedRedirectProps> = ({ user }) => {
  try {
    if (!user) return <Navigate to="/" replace />;
    
    if (user.role === 'tenant' || user.role === 'resident') {
      return <Navigate to="/tenant" replace />;
    }
    if (user.role === 'vendor_tech' || user.role === 'vendor_admin' || user.role === 'vendor_manager') {
      return <Navigate to="/vendor-tech" replace />;
    }
    if (['vendorshield_company_admin', 'vendorshield_company_manager', 'vendorshield_coordinator'].includes(user.role)) {
      return <Navigate to="/vendorshield-pro" replace />;
    }
    if (['maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director'].includes(user.role)) {
      return <Navigate to="/maintenance-team" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  } catch (error) {
    console.error('Error in role-based routing:', error);
    return <Navigate to="/dashboard" replace />;
  }
};

