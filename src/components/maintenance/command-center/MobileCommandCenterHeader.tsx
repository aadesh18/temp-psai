
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Brain, 
  Activity, 
  ChevronDown, 
  ChevronUp,
  Users,
  Building2,
  AlertTriangle
} from 'lucide-react';

interface MobileCommandCenterHeaderProps {
  totalActiveIssues: number;
  aiInsightsCount: number;
  lastUpdated: Date;
  recordsCount: number;
  teamMembersCount: number;
  vendorsCount: number;
  onRefreshData: () => void;
}

const MobileCommandCenterHeader: React.FC<MobileCommandCenterHeaderProps> = ({
  totalActiveIssues,
  aiInsightsCount,
  lastUpdated,
  recordsCount,
  teamMembersCount,
  vendorsCount,
  onRefreshData
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="space-y-4">
      {/* Main Header */}
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-3">
          <div className="p-2 bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-lg">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Command Center</h1>
            <p className="text-xs text-gray-300">AI-Powered Maintenance</p>
          </div>
        </div>

        {/* Key Metrics Row */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {totalActiveIssues > 0 && (
            <Badge variant="destructive" className="text-xs animate-pulse">
              {totalActiveIssues} Active
            </Badge>
          )}
          {aiInsightsCount > 0 && (
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/50 text-xs">
              {aiInsightsCount} AI Alerts
            </Badge>
          )}
          <Button 
            onClick={onRefreshData} 
            size="sm"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20 h-7 px-3"
          >
            <Activity className="h-3 w-3 mr-1" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Expandable System Status */}
      <Card className="bg-gray-900/60 backdrop-blur-sm border-red-500/30">
        <CardContent className="p-3">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between text-white"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">System Online</span>
            </div>
            {isExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>

          {isExpanded && (
            <div className="mt-3 space-y-2 animate-fade-in">
              <div className="text-xs text-gray-300">
                Last Updated: {lastUpdated.toLocaleTimeString()}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="text-center p-2 bg-blue-500/10 rounded">
                  <Users className="h-4 w-4 text-blue-400 mx-auto mb-1" />
                  <div className="text-xs font-medium text-blue-300">{teamMembersCount}</div>
                  <div className="text-xs text-gray-400">Team</div>
                </div>
                <div className="text-center p-2 bg-green-500/10 rounded">
                  <Building2 className="h-4 w-4 text-green-400 mx-auto mb-1" />
                  <div className="text-xs font-medium text-green-300">{vendorsCount}</div>
                  <div className="text-xs text-gray-400">Vendors</div>
                </div>
                <div className="text-center p-2 bg-purple-500/10 rounded">
                  <AlertTriangle className="h-4 w-4 text-purple-400 mx-auto mb-1" />
                  <div className="text-xs font-medium text-purple-300">{recordsCount}</div>
                  <div className="text-xs text-gray-400">Records</div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default MobileCommandCenterHeader;
