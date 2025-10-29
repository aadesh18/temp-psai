import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import VendorShieldProAuthForm from './VendorShieldProAuthForm';

const VendorShieldProAuthWrapper: React.FC = () => {
  const { user } = useAuth();

  // Redirect if already authenticated with VendorShield Pro role
  if (user && ['vendorshield_company_admin', 'vendorshield_company_manager', 'vendorshield_coordinator'].includes(user.role)) {
    return <Navigate to="/vendorshield-pro" replace />;
  }

  return <VendorShieldProAuthForm />;
};

export default VendorShieldProAuthWrapper;