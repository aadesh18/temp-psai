
import React from 'react';
import MobileTabNavigation from './MobileTabNavigation';
import MobileTabContent from './MobileTabContent';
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
import { tabConfigs } from './tabConfig';

interface MobileCommandCenterProps {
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

const MobileCommandCenter: React.FC<MobileCommandCenterProps> = ({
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
  const getTabConfig = (tabId: string) => 
    tabConfigs.find(config => config.id === tabId);

  const renderTabContent = () => {
    const tabConfig = getTabConfig(selectedTab);
    
    switch (selectedTab) {
      case 'executive':
        return (
          <MobileTabContent 
            title={tabConfig?.label}
            subtitle={tabConfig?.description}
          >
            <ExecutiveDashboard
              performanceMetrics={performanceMetrics}
              workOrders={workOrders}
              tenantRequests={tenantRequests}
              teamMembers={teamMembers}
              vendors={vendors}
            />
          </MobileTabContent>
        );

      case 'ai-command':
        return (
          <MobileTabContent 
            title={tabConfig?.label}
            subtitle={tabConfig?.description}
          >
            <AICommandCenter
              insights={aiInsights}
              performanceMetrics={performanceMetrics}
              onTakeAction={onAIAction}
            />
          </MobileTabContent>
        );

      case 'ai-decisions':
        return (
          <MobileTabContent 
            title={tabConfig?.label}
            subtitle={tabConfig?.description}
          >
            <AIDecisionEngine
              maintenanceData={[...workOrders, ...tenantRequests]}
              teamMembers={teamMembers}
              vendors={vendors}
            />
          </MobileTabContent>
        );

      case 'predictive':
        return (
          <MobileTabContent 
            title={tabConfig?.label}
            subtitle={tabConfig?.description}
          >
            <PredictiveAnalytics
              maintenanceData={[...workOrders, ...tenantRequests]}
              onScheduleMaintenance={onScheduleMaintenance}
            />
          </MobileTabContent>
        );

      case 'prioritization':
        return (
          <MobileTabContent 
            title={tabConfig?.label}
            subtitle={tabConfig?.description}
          >
            <IntelligentTaskPrioritization
              tasks={[...workOrders, ...tenantRequests]}
              onUpdatePriority={onUpdatePriority}
              onAssignTask={onAssignTask}
            />
          </MobileTabContent>
        );

      case 'ml-optimization':
        return (
          <MobileTabContent 
            title={tabConfig?.label}
            subtitle={tabConfig?.description}
          >
            <MLOptimizationEngine />
          </MobileTabContent>
        );

      case 'ai-features':
        return (
          <MobileTabContent 
            title={tabConfig?.label}
            subtitle={tabConfig?.description}
          >
            <AdvancedAIFeatures />
          </MobileTabContent>
        );

      case 'model-training':
        return (
          <MobileTabContent 
            title={tabConfig?.label}
            subtitle={tabConfig?.description}
          >
            <AIModelTraining />
          </MobileTabContent>
        );

      case 'automation':
        return (
          <MobileTabContent 
            title={tabConfig?.label}
            subtitle={tabConfig?.description}
          >
            <AutomationEngine />
          </MobileTabContent>
        );

      case 'notifications':
        return (
          <MobileTabContent 
            title={tabConfig?.label}
            subtitle={tabConfig?.description}
          >
            <SmartNotifications />
          </MobileTabContent>
        );

      case 'integrations':
        return (
          <MobileTabContent 
            title={tabConfig?.label}
            subtitle={tabConfig?.description}
          >
            <IntegrationsHub />
          </MobileTabContent>
        );

      case 'team-ops':
        return (
          <MobileTabContent 
            title={tabConfig?.label}
            subtitle={tabConfig?.description}
          >
            <TeamMap teamMembers={teamMembers} />
          </MobileTabContent>
        );

      case 'vendor-network':
        return (
          <MobileTabContent 
            title={tabConfig?.label}
            subtitle={tabConfig?.description}
          >
            <VendorEcosystemMap />
          </MobileTabContent>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      <MobileTabNavigation
        selectedTab={selectedTab}
        onTabChange={onTabChange}
      />

      <div className="min-h-[400px]">
        {renderTabContent()}
      </div>
    </div>
  );
};

export default MobileCommandCenter;
