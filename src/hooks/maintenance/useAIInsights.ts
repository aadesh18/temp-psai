
import { MaintenanceRequest } from '@/types';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';
import { VendorLocation } from '@/components/maintenance/vendor-ecosystem/types';

export interface AIInsight {
  type: 'urgent' | 'efficiency' | 'optimization' | 'cost';
  title: string;
  message: string;
  action: string;
  priority: 'high' | 'medium' | 'low';
}

export const useAIInsights = () => {
  const generateAIInsights = (
    requests: MaintenanceRequest[], 
    team: MaintenanceTeamMember[], 
    vendors: VendorLocation[]
  ): AIInsight[] => {
    const insights: AIInsight[] = [];
    
    // Predictive maintenance insights
    const overdueTasks = requests.filter(r => r.status === 'overdue').length;
    if (overdueTasks > 0) {
      insights.push({
        type: 'urgent',
        title: 'Overdue Tasks Detected',
        message: `${overdueTasks} tasks are overdue. Consider resource reallocation.`,
        action: 'Review overdue tasks',
        priority: 'high'
      });
    }

    // Team efficiency insights
    const availableTeam = team.filter(m => m.status === 'available').length;
    const pendingTasks = requests.filter(r => r.status === 'pending').length;
    
    if (pendingTasks > availableTeam * 2) {
      insights.push({
        type: 'efficiency',
        title: 'High Task Load Detected',
        message: `${pendingTasks} pending tasks with only ${availableTeam} available team members.`,
        action: 'Consider vendor assistance',
        priority: 'medium'
      });
    }

    // Vendor optimization insights
    const activeVendors = vendors.filter(v => v.status === 'working').length;
    if (activeVendors === 0 && pendingTasks > 5) {
      insights.push({
        type: 'optimization',
        title: 'Vendor Capacity Available',
        message: 'No vendors currently active. Consider dispatching for faster resolution.',
        action: 'Activate vendor network',
        priority: 'medium'
      });
    }

    // Cost optimization insights
    const highCostTasks = requests.filter(r => (r.estimatedCost || 0) > 1000).length;
    if (highCostTasks > 0) {
      insights.push({
        type: 'cost',
        title: 'High-Cost Tasks Identified',
        message: `${highCostTasks} tasks with estimated costs >$1000. Review for optimization.`,
        action: 'Review cost estimates',
        priority: 'low'
      });
    }

    return insights;
  };

  return { generateAIInsights };
};
