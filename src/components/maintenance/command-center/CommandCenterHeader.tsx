import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, Activity } from 'lucide-react';
import MobileCommandCenterHeader from './MobileCommandCenterHeader';
import { useMobileDetection } from './hooks/useMobileDetection';

interface CommandCenterHeaderProps {
  totalActiveIssues: number;
  aiInsightsCount: number;
  lastUpdated: Date;
  recordsCount: number;
  teamMembersCount: number;
  vendorsCount: number;
  onRefreshData: () => void;
}

const CommandCenterHeader: React.FC<CommandCenterHeaderProps> = ({
  totalActiveIssues,
  aiInsightsCount,
  lastUpdated,
  recordsCount,
  teamMembersCount,
  vendorsCount,
  onRefreshData
}) => {
  const { isMobile } = useMobileDetection();

  // Use mobile-optimized header on mobile devices
  if (isMobile) {
    return (
      <MobileCommandCenterHeader
        totalActiveIssues={totalActiveIssues}
        aiInsightsCount={aiInsightsCount}
        lastUpdated={lastUpdated}
        recordsCount={recordsCount}
        teamMembersCount={teamMembersCount}
        vendorsCount={vendorsCount}
        onRefreshData={onRefreshData}
      />
    );
  }

  // Desktop version (existing layout)
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg">
            <Brain className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">Maintenance Command Center</h1>
            <p className="text-gray-300">AI-Powered Maintenance Management System</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          {totalActiveIssues > 0 && (
            <Badge variant="destructive" className="animate-pulse">
              {totalActiveIssues} Active Issues
            </Badge>
          )}
          {aiInsightsCount > 0 && (
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/50">
              {aiInsightsCount} AI Alerts
            </Badge>
          )}
          <Button 
            onClick={onRefreshData} 
            variant="outline" 
            size="lg"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <Activity className="h-5 w-5 mr-2" />
            Refresh Data
          </Button>
        </div>
      </div>

      {/* System Status Bar */}
      <div className="bg-gray-900/60 backdrop-blur-sm rounded-xl p-4 border border-red-500/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-white font-medium">System Online</span>
            </div>
            <div className="text-gray-300">
              Last Updated: {lastUpdated.toLocaleTimeString()}
            </div>
            <div className="text-gray-300">
              Data Sources: {recordsCount} Records
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/50">
              {teamMembersCount} Team Members
            </Badge>
            <Badge className="bg-green-500/20 text-green-300 border-green-500/50">
              {vendorsCount} Vendors
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandCenterHeader;
