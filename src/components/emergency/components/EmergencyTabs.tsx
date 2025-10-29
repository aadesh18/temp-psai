import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ActiveEmergencyPlan from '../ActiveEmergencyPlan';
import VendorCoordination from '../VendorCoordination';
import RealTimeUpdates from '../RealTimeUpdates';
import InsuranceClaimsIntegration from '../InsuranceClaimsIntegration';
import EmergencyAnalytics from '../EmergencyAnalytics';
import PredictiveAlerts from '../PredictiveAlerts';
import { EmergencyEvent } from '@/hooks/useEmergencyData';

interface EmergencyTabsProps {
  emergency?: EmergencyEvent;
  onEmergencyAction: (action: string, emergencyId: string) => void;
}

const EmergencyTabs: React.FC<EmergencyTabsProps> = ({ emergency, onEmergencyAction }) => {
  // Mock emergency data if not provided
  const mockEmergency = emergency || {
    id: 'emr-001',
    type: 'flood' as const,
    severity: 'critical' as const,
    location: 'Mock Location',
    propertyId: 'prop-1',
    startTime: new Date().toISOString(),
    status: 'active' as const,
    aiRecommendations: [],
    currentStep: 1,
    totalSteps: 8,
    estimatedResolutionTime: '4-6 hours',
    vendorsDispatched: 2,
    insuranceNotified: true,
    costEstimate: '$15,000 - $25,000',
    businessImpact: 'moderate' as const
  };

  return (
    <Tabs defaultValue="plan" className="w-full">
      <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-4 sm:mb-6">
        <TabsTrigger value="plan" className="text-xs sm:text-sm">Active Plan</TabsTrigger>
        <TabsTrigger value="vendors" className="text-xs sm:text-sm">Vendors</TabsTrigger>
        <TabsTrigger value="updates" className="text-xs sm:text-sm">Updates</TabsTrigger>
        <TabsTrigger value="insurance" className="text-xs sm:text-sm">Insurance</TabsTrigger>
        <TabsTrigger value="analytics" className="text-xs sm:text-sm">Analytics</TabsTrigger>
        <TabsTrigger value="alerts" className="text-xs sm:text-sm">Alerts</TabsTrigger>
      </TabsList>
      
      <TabsContent value="plan">
        <ActiveEmergencyPlan emergency={mockEmergency} />
      </TabsContent>
      
      <TabsContent value="vendors">
        <VendorCoordination emergency={mockEmergency} />
      </TabsContent>
      
      <TabsContent value="updates">
        <RealTimeUpdates emergency={mockEmergency} />
      </TabsContent>
      
      <TabsContent value="insurance">
        <InsuranceClaimsIntegration emergency={mockEmergency} />
      </TabsContent>
      
      <TabsContent value="analytics">
        <EmergencyAnalytics />
      </TabsContent>
      
      <TabsContent value="alerts">
        <PredictiveAlerts />
      </TabsContent>
    </Tabs>
  );
};

export default EmergencyTabs;