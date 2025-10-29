
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { tabConfigs } from './tabConfig';
import ExecutiveDashboard from '../executive-dashboard/ExecutiveDashboard';
import AICommandCenter from '../ai-command-center/AICommandCenter';
import AIDecisionEngine from '../ai-decision-support/AIDecisionEngine';
import PredictiveAnalytics from '../ai-decision-support/PredictiveAnalytics';
import IntelligentTaskPrioritization from '../ai-decision-support/IntelligentTaskPrioritization';
import MLOptimizationEngine from '../ai-optimization/MLOptimizationEngine';
import AdvancedAIFeatures from '../ai-features/AdvancedAIFeatures';
import AIModelTraining from '../ai-features/AIModelTraining';
import AutomationEngine from '../automation/AutomationEngine';
import SmartNotifications from '../automation/SmartNotifications';
import IntegrationsHub from '../integrations/IntegrationsHub';
import TeamMap from '../team-dispatch/TeamMap';
import VendorEcosystemMap from '../vendor-ecosystem/VendorEcosystemMap';
import RevolutionaryVendorDispatch from '../../vendor-dispatch/RevolutionaryVendorDispatch';

interface DesktopCommandCenterProps {
  selectedTab: string;
  onTabChange: (value: string) => void;
  workOrders: any[];
  tenantRequests: any[];
  teamMembers: any[];
  vendors: any[];
  performanceMetrics: any;
  aiInsights: any[];
  onAIAction: (action: string, insight: any) => void;
  onScheduleMaintenance: (equipmentId: string) => void;
  onUpdatePriority: (taskId: string, newPriority: string) => void;
  onAssignTask: (taskId: string, assigneeId: string) => void;
}

const DesktopCommandCenter: React.FC<DesktopCommandCenterProps> = ({
  selectedTab,
  onTabChange,
  workOrders,
  tenantRequests,
  teamMembers,
  vendors,
  performanceMetrics,
  aiInsights,
  onAIAction,
  onScheduleMaintenance,
  onUpdatePriority,
  onAssignTask
}) => {
  return (
    <Tabs value={selectedTab} onValueChange={onTabChange} className="space-y-6">
      <TabsList className="grid w-full grid-cols-6 lg:grid-cols-13 bg-gray-800/50 border border-gray-700 gap-1">
        {tabConfigs.map((config) => (
          <TabsTrigger 
            key={config.id} 
            value={config.id} 
            className="flex items-center gap-2 text-xs lg:text-sm"
          >
            <config.icon className="h-4 w-4" />
            <span className="hidden lg:inline">{config.shortLabel}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="executive" className="space-y-6">
        <ExecutiveDashboard
          performanceMetrics={performanceMetrics}
          workOrders={workOrders}
          tenantRequests={tenantRequests}
          teamMembers={teamMembers}
          vendors={vendors}
        />
      </TabsContent>

      <TabsContent value="ai-command" className="space-y-6">
        <AICommandCenter
          insights={aiInsights}
          performanceMetrics={performanceMetrics}
          onTakeAction={onAIAction}
        />
      </TabsContent>

      <TabsContent value="ai-decisions" className="space-y-6">
        <AIDecisionEngine
          maintenanceData={[...workOrders, ...tenantRequests]}
          teamMembers={teamMembers}
          vendors={vendors}
        />
      </TabsContent>

      <TabsContent value="predictive" className="space-y-6">
        <PredictiveAnalytics
          maintenanceData={[...workOrders, ...tenantRequests]}
          onScheduleMaintenance={onScheduleMaintenance}
        />
      </TabsContent>

      <TabsContent value="prioritization" className="space-y-6">
        <IntelligentTaskPrioritization
          tasks={[...workOrders, ...tenantRequests]}
          onUpdatePriority={onUpdatePriority}
          onAssignTask={onAssignTask}
        />
      </TabsContent>

      <TabsContent value="ml-optimization" className="space-y-6">
        <MLOptimizationEngine />
      </TabsContent>

      <TabsContent value="ai-features" className="space-y-6">
        <AdvancedAIFeatures />
      </TabsContent>

      <TabsContent value="model-training" className="space-y-6">
        <AIModelTraining />
      </TabsContent>

      <TabsContent value="automation" className="space-y-6">
        <AutomationEngine />
      </TabsContent>

      <TabsContent value="notifications" className="space-y-6">
        <SmartNotifications />
      </TabsContent>

      <TabsContent value="integrations" className="space-y-6">
        <IntegrationsHub />
      </TabsContent>

      <TabsContent value="team-ops" className="space-y-6">
        <TeamMap teamMembers={teamMembers} />
      </TabsContent>

      <TabsContent value="vendor-network" className="space-y-6">
        <VendorEcosystemMap />
      </TabsContent>

      <TabsContent value="vendor-dispatch" className="space-y-6">
        <RevolutionaryVendorDispatch embedded={true} />
      </TabsContent>
    </Tabs>
  );
};

export default DesktopCommandCenter;
