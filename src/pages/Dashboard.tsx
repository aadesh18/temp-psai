import React, { memo, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import DashboardSection from '@/components/dashboard/DashboardSection';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import KeyMetrics from '@/components/dashboard/KeyMetrics';
import HorizontalScrollButtons from '@/components/dashboard/HorizontalScrollButtons';
import SecondaryMetrics from '@/components/dashboard/SecondaryMetrics';
import StatusCardGrid from '@/components/dashboard/StatusCardGrid';
import TopWorkOrders from '@/components/dashboard/TopWorkOrders';
import ActionButtons from '@/components/dashboard/ActionButtons';
import MaintenanceOverview from '@/components/dashboard/MaintenanceOverview';
import RecentAlerts from '@/components/dashboard/RecentAlerts';
import VendorPerformance from '@/components/dashboard/VendorPerformance';
import CommunicationHub from '@/components/dashboard/CommunicationHub';
import TenantRequestHub from '@/components/dashboard/TenantRequestHub';
import LossManagementOverview from '@/components/dashboard/LossManagementOverview';
import { useDashboardData } from '@/hooks/useDashboardData';
import { useDashboardPerformance } from '@/hooks/useDashboardPerformance';

const Dashboard = memo(() => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { navigationHandlers, createScrollHandler, performanceMonitor } = useDashboardPerformance();
  
  const {
    data: {
      totalProperties,
      statusCounts,
      maintenanceCounts,
      unreadCommunications,
      recentAlerts,
      workOrders,
      vendorPerformance,
      pendingTenantRequests
    },
    mockTenantRequests,
    loading,
    error
  } = useDashboardData(user);

  // Memoized handlers
  const scrollToTenantRequests = createScrollHandler('tenant-requests-hub');



  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <h2 className="text-xl font-semibold text-destructive">Dashboard Error</h2>
          <p className="text-muted-foreground">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      {/* Clean background - theme-aware */}
      <div className="fixed inset-0 -z-10 bg-background">
        {/* Light mode: Subtle bright red accents on light gray background */}
        <div className="absolute inset-0 dark:hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(220,38,38,0.04),transparent_35%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_70%,rgba(220,38,38,0.03),transparent_40%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.02),transparent_50%)]"></div>
        </div>
      </div>
      
      <div className="space-y-8 max-w-7xl mx-auto relative">
      <DashboardSection loading={loading} fallbackMessage="Failed to load dashboard header">
        <DashboardHeader user={user} />
      </DashboardSection>
      
  
      
      <DashboardSection loading={loading} fallbackMessage="Failed to load key metrics">
        <KeyMetrics 
          statusCounts={statusCounts}
          maintenanceCounts={maintenanceCounts}
          unreadCommunications={unreadCommunications}
          pendingTenantRequests={pendingTenantRequests}
          onTenantRequestsClick={scrollToTenantRequests}
        />
      </DashboardSection>
      
 
      
      <DashboardSection loading={loading}>
        <HorizontalScrollButtons />
      </DashboardSection>
      
      <DashboardSection loading={loading} fallbackMessage="Failed to load secondary metrics">
        <SecondaryMetrics
          statusCounts={statusCounts}
          maintenanceCounts={maintenanceCounts}
          unreadCommunications={unreadCommunications}
          onTenantRequestsClick={scrollToTenantRequests}
        />
      </DashboardSection>
      <DashboardSection loading={loading}>
        <ActionButtons />
      </DashboardSection>
      
      <DashboardSection loading={loading} fallbackMessage="Failed to load communication hub">
        <CommunicationHub 
          onViewAll={navigationHandlers.goToCommunications(navigate)}
        />
      </DashboardSection>
      
      <DashboardSection loading={loading} fallbackMessage="Failed to load loss management">
        <LossManagementOverview />
      </DashboardSection>
      <DashboardSection loading={loading} fallbackMessage="Failed to load status overview">
        <StatusCardGrid 
          statusCounts={statusCounts}
          maintenanceCounts={maintenanceCounts}
          unreadCommunications={unreadCommunications}
        />
      </DashboardSection>
      
        <DashboardSection loading={loading} fallbackMessage="Failed to load work orders">
          <TopWorkOrders 
            workOrders={workOrders}
            onViewAll={navigationHandlers.goToWorkOrders(navigate)}
            onViewWorkOrder={navigationHandlers.goToWorkOrder(navigate)}
          />
        </DashboardSection>
      
        <DashboardSection loading={loading} fallbackMessage="Failed to load maintenance overview">
          <MaintenanceOverview 
            requests={mockTenantRequests}
            onViewAll={navigationHandlers.goToMaintenance(navigate)}
          />
        </DashboardSection>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <DashboardSection loading={loading} fallbackMessage="Failed to load recent alerts">
            <RecentAlerts 
              alerts={recentAlerts}
              onViewAlert={navigationHandlers.goToAlert(navigate)}
              onViewAll={navigationHandlers.goToAlerts(navigate)}
            />
          </DashboardSection>
          
          <DashboardSection loading={loading} fallbackMessage="Failed to load vendor performance">
            <VendorPerformance 
              vendors={vendorPerformance}
              onViewAll={navigationHandlers.goToVendors(navigate)}
            />
          </DashboardSection>
      </div>
      
      <DashboardSection loading={loading} fallbackMessage="Failed to load tenant requests">
        <TenantRequestHub 
          requests={mockTenantRequests}
          pendingCount={pendingTenantRequests}
          onViewAll={navigationHandlers.goToMaintenance(navigate)}
        />
      </DashboardSection>
      </div>
    </div>
  );
});

Dashboard.displayName = 'Dashboard';

export default Dashboard;
