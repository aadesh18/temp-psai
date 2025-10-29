
import { MaintenanceRequest } from '@/types';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';
import { VendorLocation } from '@/components/maintenance/vendor-ecosystem/types';

export interface PerformanceMetrics {
  completionRate: number;
  averageResponseTime: string;
  teamUtilization: number;
  costEfficiency: number;
  tenantSatisfaction: number;
  vendorPerformance: number;
}

export const usePerformanceMetrics = () => {
  const calculatePerformanceMetrics = (
    requests: MaintenanceRequest[], 
    team: MaintenanceTeamMember[], 
    vendors: VendorLocation[]
  ): PerformanceMetrics => {
    const completedTasks = requests.filter(r => r.status === 'completed');
    const totalTasks = requests.length;
    
    return {
      completionRate: totalTasks > 0 ? (completedTasks.length / totalTasks) * 100 : 0,
      averageResponseTime: '2.3 hours', // TODO: Calculate from actual data
      teamUtilization: team.length > 0 ? (team.filter(m => m.status !== 'offline').length / team.length) * 100 : 0,
      costEfficiency: 87, // TODO: Calculate from cost data
      tenantSatisfaction: 94, // TODO: Calculate from ratings
      vendorPerformance: vendors.length > 0 ? vendors.reduce((acc, v) => acc + v.inSITE22Score, 0) / vendors.length : 0
    };
  };

  return { calculatePerformanceMetrics };
};
