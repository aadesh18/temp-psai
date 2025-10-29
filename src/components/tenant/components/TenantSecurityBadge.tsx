import React from 'react';
import { TenantSecurityBadgeProps } from './security-badge/types';
import { useSecuritySession } from './security-badge/hooks/useSecuritySession';
import { useVerificationActions } from './security-badge/hooks/useVerificationActions';
import SecurityBadgeContent from './security-badge/SecurityBadgeContent';

const TenantSecurityBadge: React.FC<TenantSecurityBadgeProps> = ({ tenantProfileId }) => {
  const { session, setSession, loading } = useSecuritySession(tenantProfileId);
  const {
    verifyingCode,
    handleVerifyAndAllow,
    handleRejectVerification,
    handleEmergencyAlert
  } = useVerificationActions(session, setSession, tenantProfileId);

  if (loading) {
    return (
      <div className="px-4 mb-4">
        <div className="h-48 bg-gray-200 rounded-lg animate-pulse"></div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <SecurityBadgeContent
      session={session}
      verifyingCode={verifyingCode}
      onVerifyAndAllow={handleVerifyAndAllow}
      onRejectVerification={handleRejectVerification}
      onEmergencyAlert={handleEmergencyAlert}
    />
  );
};

export default TenantSecurityBadge;
