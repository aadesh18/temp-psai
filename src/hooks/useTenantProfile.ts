import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { TenantProfile, AppBranding } from '@/types/tenant';

export const useTenantProfile = (supabaseUser: any) => {
  const [tenantProfile, setTenantProfile] = useState<TenantProfile | null>(null);
  const [appBranding, setAppBranding] = useState<AppBranding>({
    appName: 'PropertyShield Tenant',
    primaryColor: '#E62727',
    secondaryColor: '#000000'
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const loadingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hasLoadedRef = useRef(false);

  // Memoize the mock profile to prevent recreation on every render
  const mockProfile = useMemo(() => {
    if (!supabaseUser?.id) return null;
    
    return {
      id: '550e8400-e29b-41d4-a716-446655440300',
      user_id: supabaseUser.id,
      pm_company_id: 'demo-pm-company',
      property_id: '550e8400-e29b-41d4-a716-446655440200',
      unit_number: 'DEMO-101',
      lease_start_date: new Date().toISOString().split('T')[0],
      lease_end_date: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      emergency_contacts: [{ name: 'John Emergency Contact', phone: '+1-555-0199', relationship: 'Emergency Contact' }],
      preferences: { notifications: true, language: 'en', theme: 'light' },
      tenant_code: 'DEMO2025',
      is_active: true,
      property: {
        name: 'Sunset Gardens Apartments',
        address: '123 Demo Street, Demo City, DC 12345'
      },
      pm_company: {
        company_name: 'Demo Property Management LLC',
        tenant_app_branding: {
          app_name: 'Demo Tenant Portal',
          primary_color: '#E62727',
          secondary_color: '#000000'
        },
        feature_config: {
          amenity_booking: true,
          package_management: true,
          visitor_access: true,
          maintenance_requests: true,
          communication: true
        }
      }
    };
  }, [supabaseUser?.id]);

  // Memoize the default branding object
  const defaultBranding = useMemo(() => ({
    appName: 'Demo Tenant Portal',
    primaryColor: '#E62727',
    secondaryColor: '#000000'
  }), []);

  const loadTenantProfile = useCallback(async () => {
    console.log('🔄 loadTenantProfile called', { 
      userEmail: supabaseUser?.email, 
      hasLoaded: hasLoadedRef.current,
      loading 
    });

    // Prevent multiple simultaneous loads
    if (hasLoadedRef.current) {
      console.log('⏭️ Already loaded, skipping');
      return;
    }

    // Clear any existing timeout
    if (loadingTimeoutRef.current) {
      clearTimeout(loadingTimeoutRef.current);
    }

    // Set a timeout to prevent infinite loading
    loadingTimeoutRef.current = setTimeout(() => {
      console.log('⏰ Loading timeout reached');
      setError('Loading timeout. Please try again.');
      setLoading(false);
    }, 10000); // 10 second timeout

    try {
      setLoading(true);
      setError('');
      
      // For demo purposes, if this is the demo tenant user, create a mock profile
      if (supabaseUser?.email === 'tenant@propertyshield.ai' && mockProfile) {
        console.log('👤 Setting mock profile for demo user');
        
        setTenantProfile(mockProfile);
        setAppBranding(defaultBranding);

        // Apply dynamic branding to CSS custom properties
        document.documentElement.style.setProperty('--tenant-primary', '#E62727');
        document.documentElement.style.setProperty('--tenant-secondary', '#000000');
        
        hasLoadedRef.current = true;
        setLoading(false);
        
        if (loadingTimeoutRef.current) {
          clearTimeout(loadingTimeoutRef.current);
        }
        return;
      }

      console.log('🔍 Loading real tenant profile from database');
      const { data: profile, error } = await supabase
        .from('tenant_profiles')
        .select(`
          *,
          property:properties(*),
          pm_company:property_management_companies(*)
        `)
        .eq('user_id', supabaseUser?.id)
        .eq('is_active', true)
        .single();

      if (error) {
        console.error('Error loading tenant profile:', error);
        setError('Failed to load your profile. Please contact your property manager.');
        return;
      }

      console.log('✅ Real tenant profile loaded successfully');
      setTenantProfile(profile);

      // Set app branding from PM company configuration
      if (profile?.pm_company?.tenant_app_branding) {
        const branding = profile.pm_company.tenant_app_branding as any;
        setAppBranding({
          appName: branding.app_name || 'PropertyShield Tenant',
          primaryColor: branding.primary_color || '#E62727',
          secondaryColor: branding.secondary_color || '#000000',
          logoUrl: branding.logo_url
        });
      }

      // Apply dynamic branding to CSS custom properties
      document.documentElement.style.setProperty('--tenant-primary', (profile?.pm_company?.tenant_app_branding as any)?.primary_color || '#E62727');
      document.documentElement.style.setProperty('--tenant-secondary', (profile?.pm_company?.tenant_app_branding as any)?.secondary_color || '#000000');

      hasLoadedRef.current = true;
    } catch (error) {
      console.error('Error in loadTenantProfile:', error);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
      }
    }
  }, [supabaseUser?.email, supabaseUser?.id, mockProfile, defaultBranding]);

  // Auto-load when user changes
  useEffect(() => {
    console.log('🔄 useTenantProfile useEffect triggered', { 
      userEmail: supabaseUser?.email,
      hasLoaded: hasLoadedRef.current
    });
    
    if (supabaseUser && !hasLoadedRef.current) {
      loadTenantProfile();
    }
  }, [supabaseUser, loadTenantProfile]);

  const isFeatureEnabled = (feature: string): boolean => {
    if (!tenantProfile?.pm_company?.feature_config) return true;
    return tenantProfile.pm_company.feature_config[feature] !== false;
  };

  return {
    tenantProfile,
    appBranding,
    loading,
    error,
    loadTenantProfile,
    isFeatureEnabled
  };
};