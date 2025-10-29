import * as React from 'react';
import { User as SupabaseUser, Session } from '@supabase/supabase-js';
import { User } from '@/types';
import { supabase } from '@/integrations/supabase/client';
import { isVendorRoute, parseStoredUser, clearUserFromStorage } from './authUtils';

export const useAuthSession = () => {
  const [user, setUser] = React.useState<User | null>(null);
  const [supabaseUser, setSupabaseUser] = React.useState<SupabaseUser | null>(null);
  const [session, setSession] = React.useState<Session | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    // Skip AuthContext processing for vendor routes to prevent conflicts
    const currentPath = window.location.pathname;
    if (isVendorRoute(currentPath)) {
      console.log('AuthSession: Skipping auth check for standalone route:', currentPath);
      setLoading(false);
      return;
    }
    
    console.log('AuthSession: useEffect starting');
    
    // Get initial session with error handling
    const getInitialSession = async () => {
      try {
        console.log('AuthSession: Getting initial session');
        
        // Check localStorage first for custom user
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const parsedUser = parseStoredUser(storedUser);
          if (parsedUser) {
            console.log('AuthSession: Found stored user:', parsedUser);
            setUser(parsedUser);
          } else {
            clearUserFromStorage();
          }
        }

        // Then check Supabase session
        console.log('AuthSession: Checking Supabase session');
        const { data: { session }, error } = await supabase.auth.getSession();
        
        if (error) {
          console.error('Error getting session:', error);
          setHasError(true);
        } else if (session) {
          console.log('AuthSession: Found Supabase session:', session);
          setSession(session);
          setSupabaseUser(session.user);
          
          // For tenant users, clear any existing custom user data
          if (session.user?.email === 'tenant@propertyshield.ai') {
            console.log('AuthSession: Clearing custom user data for tenant');
            setUser(null);
            clearUserFromStorage();
          }
        } else {
          console.log('AuthSession: No Supabase session found');
        }
      } catch (error) {
        console.error('Error in getSession:', error);
        setHasError(true);
      } finally {
        console.log('AuthSession: Setting loading to false');
        setLoading(false);
      }
    };

    // Set up auth state listener FIRST to prevent race conditions
    console.log('AuthSession: Setting up auth state listener');
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        try {
          console.log('AuthSession: Auth state changed:', event, session);
          setSession(session);
          setSupabaseUser(session?.user ?? null);
          
          if (event === 'SIGNED_OUT') {
            console.log('AuthSession: User signed out, clearing data');
            setUser(null);
            clearUserFromStorage();
          }
          
          console.log('AuthSession: Auth state change handled');
        } catch (error) {
          console.error('Error in auth state change handler:', error);
          setHasError(true);
          setLoading(false);
        }
      }
    );

    // Then get initial session
    getInitialSession();

    return () => {
      try {
        console.log('AuthSession: Cleaning up subscription');
        subscription.unsubscribe();
      } catch (error) {
        console.error('Error unsubscribing from auth changes:', error);
      }
    };
  }, []);

  return {
    user,
    setUser,
    supabaseUser,
    session,
    loading,
    hasError
  };
};