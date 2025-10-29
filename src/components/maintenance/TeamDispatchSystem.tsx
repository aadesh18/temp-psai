
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  MapPin, 
  Zap, 
  TrendingUp, 
  Clock, 
  Star,
  Brain,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Navigation,
  Headphones
} from 'lucide-react';
import TeamMap from './team-dispatch/TeamMap';
import DispatchQueue from './team-dispatch/DispatchQueue';
import TeamPerformance from './team-dispatch/TeamPerformance';
import AIInsights from './team-dispatch/AIInsights';
import EmergencyDispatch from './team-dispatch/EmergencyDispatch';
import { useTeamData } from './team-dispatch/hooks/useTeamData';

const TeamDispatchSystem = () => {
  const { teamMembers, loading, refreshData } = useTeamData();
  const [selectedTab, setSelectedTab] = useState('overview');
  const [emergencyMode, setEmergencyMode] = useState(false);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(refreshData, 30000);
    return () => clearInterval(interval);
  }, [refreshData]);

  const getStatusCounts = () => {
    const counts = {
      available: 0,
      on_job: 0,
      en_route: 0,
      break: 0,
      offline: 0
    };
    
    teamMembers.forEach(member => {
      counts[member.status]++;
    });
    
    return counts;
  };

  const statusCounts = getStatusCounts();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-900 p-4">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-900 p-4">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">AI Maintenance Team Dispatch</h1>
              <p className="text-gray-300">Revolutionary smart dispatch powered by AI</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              onClick={() => setEmergencyMode(!emergencyMode)}
              variant={emergencyMode ? "destructive" : "outline"}
              size="lg"
              className="flex items-center gap-2"
            >
              <AlertTriangle className="h-5 w-5" />
              {emergencyMode ? 'Exit Emergency' : 'Emergency Mode'}
            </Button>
            <Button onClick={refreshData} variant="outline" size="lg">
              <Activity className="h-5 w-5 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Status Overview Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <Card className="bg-green-500/20 border-green-500/30">
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <CheckCircle2 className="h-6 w-6 text-green-400" />
              </div>
              <div className="text-2xl font-bold text-green-400">{statusCounts.available}</div>
              <div className="text-sm text-green-300">Available</div>
            </CardContent>
          </Card>
          
          <Card className="bg-blue-500/20 border-blue-500/30">
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Activity className="h-6 w-6 text-blue-400" />
              </div>
              <div className="text-2xl font-bold text-blue-400">{statusCounts.on_job}</div>
              <div className="text-sm text-blue-300">On Job</div>
            </CardContent>
          </Card>
          
          <Card className="bg-yellow-500/20 border-yellow-500/30">
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Navigation className="h-6 w-6 text-yellow-400" />
              </div>
              <div className="text-2xl font-bold text-yellow-400">{statusCounts.en_route}</div>
              <div className="text-sm text-yellow-300">En Route</div>
            </CardContent>
          </Card>
          
          <Card className="bg-purple-500/20 border-purple-500/30">
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Clock className="h-6 w-6 text-purple-400" />
              </div>
              <div className="text-2xl font-bold text-purple-400">{statusCounts.break}</div>
              <div className="text-sm text-purple-300">On Break</div>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-500/20 border-gray-500/30">
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <Headphones className="h-6 w-6 text-gray-400" />
              </div>
              <div className="text-2xl font-bold text-gray-400">{statusCounts.offline}</div>
              <div className="text-sm text-gray-300">Offline</div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Emergency Mode Overlay */}
      {emergencyMode && <EmergencyDispatch onClose={() => setEmergencyMode(false)} />}

      {/* Main Content */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 bg-gray-800/50 border border-gray-700">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Live Map
          </TabsTrigger>
          <TabsTrigger value="dispatch" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Smart Dispatch
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="insights" className="flex items-center gap-2">
            <Brain className="h-4 w-4" />
            AI Insights
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <Star className="h-4 w-4" />
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <TeamMap teamMembers={teamMembers} />
        </TabsContent>

        <TabsContent value="dispatch" className="space-y-6">
          <DispatchQueue teamMembers={teamMembers} refreshData={refreshData} />
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <TeamPerformance teamMembers={teamMembers} />
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          <AIInsights teamMembers={teamMembers} />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gray-900/95 border-red-500/30">
              <CardHeader>
                <CardTitle className="text-white">Team Analytics Dashboard</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-400">
                  Advanced analytics coming soon...
                </div>
              </CardContent>
            </Card>
            <Card className="bg-gray-900/95 border-red-500/30">
              <CardHeader>
                <CardTitle className="text-white">Predictive Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-gray-400">
                  AI-powered predictions coming soon...
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TeamDispatchSystem;
