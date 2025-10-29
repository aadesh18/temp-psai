import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Users, Zap, MessageSquare } from 'lucide-react';
import MapboxMap from './MapboxMap';
import TeamStatusOverview from './TeamStatusOverview';
import TeamPerformance from './TeamPerformance';
import TeamMemberDetails from './TeamMemberDetails';
import DispatchQueue from './DispatchQueue';
import EmergencyDispatch from './EmergencyDispatch';
import AIInsights from './AIInsights';
import MapLegend from './MapLegend';
import { useTeamLocationData } from './hooks/useTeamLocationData';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';

interface TeamMapProps {
  teamMembers: any[];
}

const TeamMap: React.FC<TeamMapProps> = ({ teamMembers }) => {
  const [selectedMember, setSelectedMember] = useState<MaintenanceTeamMember | null>(null);
  const [showDispatch, setShowDispatch] = useState(false);
  const [showEmergencyDispatch, setShowEmergencyDispatch] = useState(false);

  const teamLocationData = useTeamLocationData(teamMembers);

  const {
    teamMembersWithLocations,
    handleLocationUpdate
  } = teamLocationData;

  return (
    <div className="space-y-6 pt-12 md:pt-16 lg:pt-20">
      {/* Team Status Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <TeamStatusOverview
          teamMembers={teamMembersWithLocations}
          selectedMember={selectedMember}
          onMemberSelect={setSelectedMember}
        />
      </div>

      {/* AI Insights */}
      <AIInsights teamMembers={teamMembersWithLocations} />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Map View */}
        <div className="xl:col-span-2">
          <Card className="bg-gray-900/95 border-red-500/30">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-white flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-red-500" />
                  Team Location Tracking
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-500/20 text-green-300 border-green-500/50">
                    {teamMembersWithLocations.length} Active
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="h-96 relative">
                <MapboxMap
                  teamMembers={teamMembersWithLocations}
                  onMemberSelect={setSelectedMember}
                  selectedMember={selectedMember}
                />
              </div>
              <div className="p-4">
                <MapLegend />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Team Actions & Details */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card className="bg-gray-900/95 border-red-500/30">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Zap className="h-5 w-5 text-red-500" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                onClick={() => setShowDispatch(true)} 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Users className="h-4 w-4 mr-2" />
                Dispatch Queue
              </Button>
              <Button 
                onClick={() => setShowEmergencyDispatch(true)} 
                className="w-full bg-red-600 hover:bg-red-700 text-white"
              >
                <Zap className="h-4 w-4 mr-2" />
                Emergency Dispatch
              </Button>
              <Button 
                variant="outline" 
                className="w-full bg-gray-800 border-gray-600 hover:bg-gray-700 text-white"
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Team Communication
              </Button>
            </CardContent>
          </Card>

          {/* Selected Member Details */}
          {selectedMember && (
            <TeamMemberDetails
              selectedMember={selectedMember}
              onLocationUpdate={handleLocationUpdate}
            />
          )}

          {/* Team Performance */}
          <TeamPerformance teamMembers={teamMembers} />
        </div>
      </div>

      {/* Dispatch Queue Modal */}
      {showDispatch && (
        <DispatchQueue
          teamMembers={teamMembers}
          refreshData={() => {}}
        />
      )}

      {/* Emergency Dispatch Modal */}
      {showEmergencyDispatch && (
        <EmergencyDispatch
          onClose={() => setShowEmergencyDispatch(false)}
        />
      )}
    </div>
  );
};

export default TeamMap;
