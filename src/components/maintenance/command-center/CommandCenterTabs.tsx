
import React from 'react';
import MobileCommandCenter from './MobileCommandCenter';
import DesktopCommandCenter from './DesktopCommandCenter';
import { useMobileDetection } from './hooks/useMobileDetection';

interface CommandCenterTabsProps {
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

const CommandCenterTabs: React.FC<CommandCenterTabsProps> = (props) => {
  const { isMobile, isTablet } = useMobileDetection();

  // Mobile/Tablet optimized version
  if (isMobile || isTablet) {
    return <MobileCommandCenter {...props} />;
  }

  // Desktop version
  return <DesktopCommandCenter {...props} />;
};

export default CommandCenterTabs;
