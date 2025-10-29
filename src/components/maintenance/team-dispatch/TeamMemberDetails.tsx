
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  User, 
  Phone,
  Clock,
  MapPin,
  Star,
  Navigation,
  Wrench
} from 'lucide-react';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';
import GPSTrackingControl from './GPSTrackingControl';

interface TeamMemberDetailsProps {
  selectedMember: MaintenanceTeamMember | null;
  onLocationUpdate: (position: GeolocationPosition) => void;
}

const TeamMemberDetails: React.FC<TeamMemberDetailsProps> = ({ 
  selectedMember, 
  onLocationUpdate 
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
    <Card className="bg-gray-900/95 border-red-500/30">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <User className="h-5 w-5 text-blue-500" />
          Team Details
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {selectedMember ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">{selectedMember.name}</h3>
              <Badge variant="secondary" className={`${getStatusColor(selectedMember.status)} text-white`}>
                {getStatusText(selectedMember.status)}
              </Badge>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-300">
                <User className="h-4 w-4" />
                <span>ID: {selectedMember.employee_id}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Phone className="h-4 w-4" />
                <span>{selectedMember.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Clock className="h-4 w-4" />
                <span>Shift: {selectedMember.shift_start || '8:00'} - {selectedMember.shift_end || '17:00'}</span>
              </div>
              {selectedMember.current_location && (
                <div className="flex items-center gap-2 text-gray-300">
                  <MapPin className="h-4 w-4" />
                  <span>
                    {selectedMember.current_location.lat.toFixed(4)}, {selectedMember.current_location.lng.toFixed(4)}
                  </span>
                </div>
              )}
            </div>

            {/* Skills */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-2">Skills & Certifications</h4>
              <div className="flex flex-wrap gap-1">
                {selectedMember.skills?.map((skill, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className="text-xs border-blue-500/30 text-blue-300"
                  >
                    {skill.skill} ({skill.level})
                    {skill.certified && <Star className="h-3 w-3 ml-1 fill-yellow-400 text-yellow-400" />}
                  </Badge>
                )) || (
                  <Badge variant="outline" className="text-xs border-blue-500/30 text-blue-300">
                    General Maintenance
                  </Badge>
                )}
              </div>
            </div>

            {/* Performance Score */}
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-300">InSITE22 Score</span>
                <span className="text-xl font-bold text-green-400">87.5</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full" style={{ width: '87.5%' }}></div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full">
                <Navigation className="h-4 w-4 mr-2" />
                Send Location
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                <Wrench className="h-4 w-4 mr-2" />
                Assign Job
              </Button>
            </div>

            {/* GPS Tracking Control */}
            <div className="border-t border-gray-700 pt-4">
              <GPSTrackingControl 
                teamMember={selectedMember}
                onLocationUpdate={onLocationUpdate}
              />
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <User className="h-12 w-12 mx-auto mb-4 text-gray-500" />
            <p className="text-gray-400">Click a team member on the map to view details</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TeamMemberDetails;
