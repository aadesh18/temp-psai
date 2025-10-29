import * as React from 'react';
import { User as SupabaseUser, Session } from '@supabase/supabase-js';
import { User } from '@/types';
import { supabase } from '@/integrations/supabase/client';
import { isVendorRoute, parseStoredUser, saveUserToStorage, clearUserFromStorage } from './authUtils';
import AuthErrorFallback from './AuthErrorFallback';

interface AuthContextType {
  user: User | null;
  supabaseUser: SupabaseUser | null;
  session: Session | null;
  loading: boolean;
  login: (user: User) => void;
  logout: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = React.useState<User | null>(null);
  const [supabaseUser, setSupabaseUser] = React.useState<SupabaseUser | null>(null);
  const [session, setSession] = React.useState<Session | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    // Skip AuthContext processing for vendor routes to prevent conflicts
    const currentPath = window.location.pathname;
    if (isVendorRoute(currentPath)) {
      console.log('AuthProvider: Skipping auth check for standalone route:', currentPath);
      setLoading(false);
      return;
    }

    console.log('AuthProvider: useEffect starting');

    const getInitialSession = async () => {
      try {
        console.log('AuthProvider: Getting initial session');

        // Check localStorage first for custom user
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const parsedUser = parseStoredUser(storedUser);
          if (parsedUser) {
            console.log('AuthProvider: Found stored user:', parsedUser);
            setUser(parsedUser);
          } else {
            clearUserFromStorage();
          }
        }

        // Then check Supabase session
        console.log('AuthProvider: Checking Supabase session');
        const { data: { session }, error } = await supabase.auth.getSession();

        if (error) {
          console.error('Error getting session:', error);
          setHasError(true);
        } else if (session) {
          console.log('AuthProvider: Found Supabase session:', session);
          setSession(session);
          setSupabaseUser(session.user);

          // For tenant users, clear any existing custom user data
          if (session.user?.email === 'tenant@propertyshield.ai') {
            console.log('AuthProvider: Clearing custom user data for tenant');
            setUser(null);
            clearUserFromStorage();
          }
        } else {
          console.log('AuthProvider: No Supabase session found');
        }
      } catch (error) {
        console.error('Error in getSession:', error);
        setHasError(true);
      } finally {
        console.log('AuthProvider: Setting loading to false');
        setLoading(false);
      }
    };

    // Set up auth state listener FIRST to prevent race conditions
    console.log('AuthProvider: Setting up auth state listener');
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      try {
        console.log('AuthProvider: Auth state changed:', event, session);
        setSession(session);
        setSupabaseUser(session?.user ?? null);

        if (event === 'SIGNED_OUT') {
          console.log('AuthProvider: User signed out, clearing data');
          setUser(null);
          clearUserFromStorage();
        }

        console.log('AuthProvider: Auth state change handled');
      } catch (error) {
        console.error('Error in auth state change handler:', error);
        setHasError(true);
        setLoading(false);
      }
    });

    // Then get initial session
    getInitialSession();

    return () => {
      try {
        console.log('AuthProvider: Cleaning up subscription');
        subscription.unsubscribe();
      } catch (error) {
        console.error('Error unsubscribing from auth changes:', error);
      }
    };
  }, []);
  
  const login = (user: User) => {
    setUser(user);
    saveUserToStorage(user);
  };

  const logout = async () => {
    // Clear custom user
    setUser(null);
    clearUserFromStorage();
    
    // Sign out from Supabase if logged in
    if (session) {
      await signOut();
    }
  };
  
  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('Error signing out:', error);
      }
    } catch (error) {
      console.error('Error in signOut:', error);
    }
  };
  
  // Render error fallback if AuthProvider encounters an error
  if (hasError) {
    return <AuthErrorFallback />;
  }

  return (
    <AuthContext.Provider value={{ 
      user, 
      supabaseUser, 
      session, 
      loading, 
      login, 
      logout, 
      signOut 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    // More detailed error for debugging
    console.error('useAuth hook called outside of AuthProvider context');
    throw new Error('useAuth must be used within an AuthProvider. Make sure your component is wrapped with AuthProvider.');
  }
  return context;
};

// Safe hook that returns null if context is not available
export const useAuthSafe = (): AuthContextType | null => {
  const context = React.useContext(AuthContext);
  return context || null;
};