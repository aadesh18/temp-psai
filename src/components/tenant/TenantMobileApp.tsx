import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import ErrorBoundary from '@/components/ui/error-boundary';

// Components
import TenantHeader from './components/TenantHeader';
import TenantNavigationBar from './components/TenantNavigationBar';
import TenantLoadingState from './components/TenantLoadingState';
import TenantErrorState from './components/TenantErrorState';
import TenantTabContent from './components/TenantTabContent';
import TenantAppBackground from './components/TenantAppBackground';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import FloatingActionButton from './components/FloatingActionButton';
import TenantSidebar from './components/TenantSidebar';

// Types and Hooks
import { TabType } from '@/types/tenant';
import { useTenantProfile } from '@/hooks/useTenantProfile';
import { SidebarProvider } from '@/components/ui/sidebar';

const TenantMobileApp: React.FC = () => {
  const navigate = useNavigate();
  const { supabaseUser } = useAuth();
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState<TabType>('home');
  
  const {
    tenantProfile,
    appBranding,
    loading,
    error,
    loadTenantProfile,
    isFeatureEnabled
  } = useTenantProfile(supabaseUser);

  useEffect(() => {
    console.log('🔄 TenantMobileApp useEffect triggered', { 
      supabaseUser: !!supabaseUser, 
      userEmail: supabaseUser?.email
    });
    
    // Redirect to tenant auth if no user is logged in
    if (!supabaseUser) {
      console.log('❌ No user found, redirecting to tenant auth');
      navigate('/tenant-auth');
    }
  }, [supabaseUser, navigate]);


  // Loading state for mobile detection
  if (isMobile === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Tenant app should work on mobile and tablet, desktop shows responsive warning
  if (isMobile === false) {
    return (
      <div className="max-w-md mx-auto mt-8">
        <Card>
          <CardContent className="p-6 text-center">
            <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-yellow-500" />
            <h3 className="text-lg font-semibold mb-2">Mobile or Tablet Recommended</h3>
            <p className="text-muted-foreground">
              The Tenant app is optimized for mobile devices and tablets. For the best experience, please access this from your phone or tablet.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              You can continue on desktop, but some features may not work optimally.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (loading) {
    return <TenantLoadingState appBranding={appBranding} />;
  }

  if (error || !tenantProfile) {
    return <TenantErrorState appBranding={appBranding} onRetry={loadTenantProfile} />;
  }

  return (
    <ErrorBoundary>
      <TenantAppBackground />
      
      <SidebarProvider defaultOpen={false}>
        <div className="flex w-full">
          <TenantSidebar tenantProfile={tenantProfile} />
          
          <div className="fixed inset-0 z-10">
            <div className="flex flex-col h-full">
              <TenantHeader 
                tenantProfile={tenantProfile}
                appBranding={appBranding}
              />

              {/* Main Content */}
              <div className="flex-1 overflow-y-auto pb-20 px-4">
                <TenantTabContent
                  activeTab={activeTab}
                  tenantProfile={tenantProfile}
                  isFeatureEnabled={isFeatureEnabled}
                  onProfileUpdate={loadTenantProfile}
                  onTabChange={setActiveTab}
                />
              </div>

              <TenantNavigationBar 
                activeTab={activeTab}
                onTabChange={setActiveTab}
                isFeatureEnabled={isFeatureEnabled}
                appBranding={appBranding}
              />
            </div>
          </div>
        </div>

        {/* Floating Action Button */}
        <FloatingActionButton
          onReportIssue={() => setActiveTab('requests')}
          onPostUpdate={() => setActiveTab('messages')}
        />

        {/* PWA Install Prompt */}
        <PWAInstallPrompt />
      </SidebarProvider>
    </ErrorBoundary>
  );
};

export default TenantMobileApp;