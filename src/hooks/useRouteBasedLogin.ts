import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { UserRole } from '@/types/user';
import { LoginCredentials, RouteBasedUser } from '@/types/route-based-login';
import { getRouteBasedMockUsers } from '@/data/route-based-mock-data';
import { getAppConfig } from '@/utils/route-based-login-config';

export const useRouteBasedLogin = (targetRole: UserRole, appName: string) => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Check if already logged in and redirect
  useEffect(() => {
    const storageKey = targetRole === 'maintenance_tech' ? 'user' : 'vendorTechUser';
    const storedUser = localStorage.getItem(storageKey);
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        if (targetRole === 'maintenance_tech' && ['maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director'].includes(user.role)) {
          navigate('/maintenance-dashboard');
        } else if (targetRole === 'vendor_tech' && ['vendor_tech', 'vendor_admin', 'vendor_manager'].includes(user.role)) {
          navigate('/vendor-dashboard');
        }
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem(storageKey);
      }
    }
  }, [targetRole, navigate]);

  const handleLogin = (credentials: LoginCredentials) => {
    return new Promise<void>((resolve, reject) => {
      setIsLoading(true);
      
      console.log('=== LOGIN ATTEMPT ===');
      console.log('Target role:', targetRole);
      console.log('App name:', appName);
      console.log('Email entered:', credentials.email);
      console.log('Password entered:', credentials.password ? '[HIDDEN - length: ' + credentials.password.length + ']' : 'EMPTY');
      
      setTimeout(() => {
        if (!credentials.email || !credentials.password) {
          console.log('ERROR: Missing credentials');
          toast.error('Please enter both email and password');
          setIsLoading(false);
          reject(new Error('Missing credentials'));
          return;
        }
        
        const mockUsers = getRouteBasedMockUsers(targetRole);
        console.log('Mock users available:', mockUsers.map(u => ({ email: u.email, role: u.role })));
        
        const foundUser = mockUsers.find(u => u.email.toLowerCase() === credentials.email.toLowerCase().trim());
        console.log('User found:', !!foundUser);
        console.log('Password match:', credentials.password === 'password');
        
        if (foundUser && credentials.password === 'password') {
          console.log('LOGIN SUCCESS - User:', foundUser.email);
          toast.success(`Welcome to ${appName}!`);
          
          // Store user info in localStorage with correct key and redirect
          const storageKey = targetRole === 'maintenance_tech' ? 'user' : 'vendorTechUser';
          localStorage.setItem(storageKey, JSON.stringify(foundUser));
          console.log('User stored in localStorage with key:', storageKey);
          
          // Navigate to appropriate dashboard
          if (targetRole === 'maintenance_tech') {
            console.log('Navigating to /maintenance-dashboard');
            navigate('/maintenance-dashboard');
          } else {
            console.log('Navigating to /vendor-dashboard');
            navigate('/vendor-dashboard');
          }
          resolve();
        } else {
          console.log('LOGIN FAILED');
          const config = getAppConfig(targetRole);
          toast.error(`Invalid credentials. Use ${config.demoEmail} / password`);
          reject(new Error('Invalid credentials'));
        }
        
        setIsLoading(false);
      }, 1000);
    });
  };

  const handleBackToMain = () => {
    // Clear both localStorage keys and navigate to main login
    localStorage.removeItem('user');
    localStorage.removeItem('vendorTechUser');
    // Force a full page reload to clear all auth state
    window.location.href = '/';
  };

  return {
    isLoading,
    handleLogin,
    handleBackToMain,
    config: getAppConfig(targetRole)
  };
};