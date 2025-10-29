
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';

interface TeamStatusOverviewProps {
  teamMembers: MaintenanceTeamMember[];
  selectedMember: MaintenanceTeamMember | null;
  onMemberSelect: (member: MaintenanceTeamMember) => void;
}

const TeamStatusOverview: React.FC<TeamStatusOverviewProps> = ({
  teamMembers,
  selectedMember,
  onMemberSelect
}) => {
  const getStatusColor = (status: string) => {
    const colors = {
      available: 'bg-green-500',
      on_job: 'bg-blue-500',
      en_route: 'bg-yellow-500',
      break: 'bg-purple-500',
      offline: 'bg-gray-500'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-500';
  };

  const getStatusText = (status: string) => {
    const text = {
      available: 'Available',
      on_job: 'On Job',
      en_route: 'En Route',
      break: 'On Break',
      offline: 'Offline'
    };
    return text[status as keyof typeof text] || status;
  };

  return (
    <Card className="lg:col-span-4 bg-gray-900/95 border-red-500/30">
      <CardHeader>
        <CardTitle className="text-white">Team Status Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className={`bg-gray-800/50 rounded-lg p-4 cursor-pointer hover:bg-gray-800/70 transition-colors border-l-4 ${
                selectedMember?.id === member.id ? 'border-blue-500 bg-gray-800/70' : 'border-transparent'
              }`}
              onClick={() => onMemberSelect(member)}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-white truncate">{member.name}</h4>
                <div className={`w-3 h-3 rounded-full ${getStatusColor(member.status)}`}></div>
              </div>
              <p className="text-sm text-gray-400 mb-2">{member.employee_id}</p>
              <Badge variant="secondary" className={`${getStatusColor(member.status)} text-white text-xs`}>
                {getStatusText(member.status)}
              </Badge>
              {member.current_location && (
                <p className="text-xs text-gray-500 mt-2">
                  📍 {member.current_location.lat.toFixed(3)}, {member.current_location.lng.toFixed(3)}
                </p>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default TeamStatusOverview;
