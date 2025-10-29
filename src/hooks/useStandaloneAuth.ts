import { useState, useEffect } from 'react';
import { UserRole } from '@/types/user';

interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  assignedProperties: any[];
  preferences: any;
  isActive: boolean;
  createdAt: string;
  lastLogin: string;
}

interface UseStandaloneAuthOptions {
  requiredRoles: UserRole[];
  redirectPath: string;
  storageKey?: string; // Add optional storage key
}

export const useStandaloneAuth = ({ requiredRoles, redirectPath, storageKey = 'user' }: UseStandaloneAuthOptions) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasRequiredRole, setHasRequiredRole] = useState(false);

  useEffect(() => {
    const checkAuthentication = () => {
      console.log('=== STANDALONE AUTH CHECK ===');
      console.log('Required roles:', requiredRoles);
      console.log('Redirect path:', redirectPath);
      console.log('Storage key:', storageKey);
      console.log('Is mobile environment:', /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
      
      try {
        // Check if localStorage is available (important for mobile)
        if (typeof Storage === 'undefined') {
          console.error('localStorage is not available');
          setUser(null);
          setIsAuthenticated(false);
          setHasRequiredRole(false);
          setLoading(false);
          return;
        }

        const storedUser = localStorage.getItem(storageKey);
        console.log(`Stored user in localStorage (${storageKey}):`, storedUser);
        
        if (!storedUser) {
          console.log('No user found in localStorage');
          setUser(null);
          setIsAuthenticated(false);
          setHasRequiredRole(false);
          setLoading(false);
          return;
        }

        const userData = JSON.parse(storedUser);
        console.log('Parsed user data:', userData);
        console.log('User role:', userData.role);
        
        setUser(userData);
        setIsAuthenticated(true);
        
        const roleMatch = requiredRoles.includes(userData.role);
        console.log('Role match:', roleMatch);
        setHasRequiredRole(roleMatch);
        
      } catch (error) {
        console.error('Error parsing stored user:', error);
        try {
          localStorage.removeItem(storageKey);
        } catch (removeError) {
          console.error('Error removing invalid user data:', removeError);
        }
        setUser(null);
        setIsAuthenticated(false);
        setHasRequiredRole(false);
      } finally {
        setLoading(false);
      }
    };

    // Add longer delay for mobile environments to ensure localStorage is ready
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const delay = isMobile ? 300 : 100;
    const timer = setTimeout(checkAuthentication, delay);
    
    return () => clearTimeout(timer);
  }, [requiredRoles, redirectPath, storageKey]);

  const logout = () => {
    localStorage.removeItem(storageKey);
    setUser(null);
    setIsAuthenticated(false);
    setHasRequiredRole(false);
    window.location.href = redirectPath;
  };

  return {
    user,
    loading,
    isAuthenticated,
    hasRequiredRole,
    logout
  };
};