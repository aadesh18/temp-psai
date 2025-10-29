import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { UserRole } from '@/types/user';

interface StandaloneAuthGuardProps {
  children: React.ReactNode;
  requiredRoles: UserRole[];
  redirectPath: string;
}

const StandaloneAuthGuard: React.FC<StandaloneAuthGuardProps> = ({ 
  children, 
  requiredRoles, 
  redirectPath 
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasRequiredRole, setHasRequiredRole] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      try {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
          setIsAuthenticated(false);
          setHasRequiredRole(false);
          setLoading(false);
          return;
        }

        const userData = JSON.parse(storedUser);
        setIsAuthenticated(true);
        
        const roleMatch = requiredRoles.includes(userData.role);
        setHasRequiredRole(roleMatch);
        
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('user');
        setIsAuthenticated(false);
        setHasRequiredRole(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [requiredRoles]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto mb-2"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !hasRequiredRole) {
    return <Navigate to={redirectPath} replace />;
  }

  return <>{children}</>;
};

export default StandaloneAuthGuard;