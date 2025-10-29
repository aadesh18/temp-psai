import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export const useTenantAuth = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (email: string, password: string) => {
    setError('');
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        // Verify tenant profile exists and is active
        const { data: tenantProfile, error: profileError } = await supabase
          .from('tenant_profiles')
          .select('*')
          .eq('user_id', data.user.id)
          .eq('is_active', true)
          .single();

        if (profileError || !tenantProfile) {
          throw new Error('No active tenant profile found. Please contact your property manager.');
        }

        toast.success('Welcome back!');
        navigate('/tenant');
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      setError(error.message || 'Authentication failed');
      toast.error(error.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (
    email: string, 
    password: string, 
    propertyCode: string, 
    unitNumber: string
  ) => {
    setError('');
    setLoading(true);

    try {
      if (!propertyCode || !unitNumber) {
        throw new Error('Property code and unit number are required for registration.');
      }

      // First, verify property code exists
      const { data: pmCompany, error: companyError } = await supabase
        .from('property_management_companies')
        .select('id, company_name')
        .eq('is_active', true)
        .single();

      if (companyError || !pmCompany) {
        throw new Error('Invalid property code. Please check with your property manager.');
      }

      // Register user
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/tenant`,
          data: {
            property_code: propertyCode,
            unit_number: unitNumber,
          }
        }
      });

      if (error) throw error;

      if (data.user) {
        // Create tenant profile
        const { error: profileError } = await supabase
          .from('tenant_profiles')
          .insert({
            user_id: data.user.id,
            pm_company_id: pmCompany.id,
            unit_number: unitNumber,
            tenant_code: propertyCode,
            preferences: {
              notifications: true,
              language: 'en'
            }
          });

        if (profileError) {
          console.error('Error creating tenant profile:', profileError);
          throw new Error('Failed to create tenant profile. Please try again.');
        }

        toast.success('Registration successful! Please check your email to verify your account.');
        return true; // Indicate successful signup
      }
    } catch (error: any) {
      console.error('Auth error:', error);
      setError(error.message || 'Authentication failed');
      toast.error(error.message || 'Authentication failed');
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    setError,
    handleLogin,
    handleSignUp
  };
};