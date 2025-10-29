import React from 'react';
import { Navigate } from 'react-router-dom';
import MaintenanceTeamApp from '@/components/maintenance-team/MaintenanceTeamApp';
import { useStandaloneAuth } from '@/hooks/useStandaloneAuth';
import { UserRole } from '@/types/user';

const MaintenanceTeam: React.FC = () => {
  const { 
    user, 
    loading, 
    isAuthenticated, 
    hasRequiredRole 
  } = useStandaloneAuth({
    requiredRoles: [
      'maintenance_tech' as UserRole,
      'maintenance_supervisor' as UserRole, 
      'maintenance_coordinator' as UserRole,
      'maintenance_director' as UserRole
    ],
    redirectPath: '/maintenance-team'
  });
  
  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
          <p>Loading MaintShield...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated or doesn't have required role
  if (!isAuthenticated || !hasRequiredRole) {
    console.log('Authentication failed - redirecting to login');
    return <Navigate to="/maintenance-team" replace />;
  }

  console.log('Authentication successful - rendering MaintenanceTeamApp');
  return <MaintenanceTeamApp user={user} />;
};

export default MaintenanceTeam;