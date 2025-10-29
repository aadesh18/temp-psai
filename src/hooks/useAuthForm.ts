import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { mockUsers } from '@/data/auth-mock-data';
import { LoginCredentials, SignupData, MockUser } from '@/types/auth-form';

export const useAuthForm = (onLogin: (user: any) => void) => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const findUserByEmail = (email: string): MockUser | undefined => {
    const trimmedEmail = email.toLowerCase().trim();
    return mockUsers.find(u => u.email.toLowerCase() === trimmedEmail);
  };

  const navigateByRole = (user: MockUser) => {
    console.log('Navigating based on role:', user.role);
    if (user.role === 'vendor_tech' || user.role === 'vendor_admin' || user.role === 'vendor_manager') {
      console.log('Navigating to /vendor-tech');
      navigate('/vendor-tech');
    } else if (user.role === 'tenant') {
      console.log('Navigating to /tenant');
      navigate('/tenant');
    } else if (['maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director'].includes(user.role)) {
      console.log('Navigating to /maintenance-team');
      navigate('/maintenance-team');
    } else {
      console.log('Navigating to /dashboard');
      navigate('/dashboard');
    }
  };

  const handleLogin = (credentials: LoginCredentials) => {
    return new Promise<void>((resolve, reject) => {
      setIsLoading(true);
      
      console.log('=== LOGIN DEBUG START ===');
      console.log('Login attempt with:', { 
        email: credentials.email, 
        emailLength: credentials.email?.length,
        password: credentials.password,
        passwordLength: credentials.password?.length,
        emailTrimmed: credentials.email?.trim(),
        emailLowercase: credentials.email?.toLowerCase().trim()
      });
      console.log('Available mock users:', mockUsers.map(u => ({ email: u.email, role: u.role })));
      
      setTimeout(() => {
        try {
          if (!credentials.email || !credentials.password) {
            console.error('Missing credentials:', { email: !!credentials.email, password: !!credentials.password });
            toast.error('Please enter both email and password');
            setIsLoading(false);
            reject(new Error('Missing credentials'));
            return;
          }
          
          const user = findUserByEmail(credentials.email);
          
          console.log('Email search details:', { 
            searchEmail: credentials.email.toLowerCase().trim(),
            foundUser: !!user,
            exactMatch: user ? user.email : 'NO MATCH',
            allEmails: mockUsers.map(u => u.email.toLowerCase())
          });
          
          console.log('Password check details:', { 
            providedPassword: `"${credentials.password}"`,
            expectedPassword: '"password"',
            match: credentials.password === 'password',
            passwordType: typeof credentials.password,
            hasWhitespace: credentials.password !== credentials.password.trim()
          });
          
          if (user && credentials.password === 'password') {
            console.log('✅ Login successful for user:', user.email);
            toast.success('Login successful');
            
            console.log('Calling onLogin with user:', user);
            onLogin(user);
            
            navigateByRole(user);
            resolve();
          } else {
            console.error('❌ Login failed:', { 
              userFound: !!user, 
              passwordCorrect: credentials.password === 'password',
              actualUser: user || 'NO USER FOUND',
              failureReason: !user ? 'EMAIL_NOT_FOUND' : 'WRONG_PASSWORD'
            });
            toast.error('Invalid credentials. Use admin@propertyshield.ai / password');
            reject(new Error('Invalid credentials'));
          }
          
          console.log('=== LOGIN DEBUG END ===');
          setIsLoading(false);
        } catch (error) {
          console.error('Login error:', error);
          toast.error('Login failed due to an error');
          setIsLoading(false);
          reject(error);
        }
      }, 1000);
    });
  };

  const handleSignup = (signupData: SignupData) => {
    return new Promise<void>((resolve) => {
      setIsLoading(true);
      
      setTimeout(() => {
        toast.info('Sign up functionality is not available in the demo. Please use the login tab.');
        setIsLoading(false);
        resolve();
      }, 1000);
    });
  };

  return {
    isLoading,
    handleLogin,
    handleSignup,
    mockUsers,
    navigate
  };
};