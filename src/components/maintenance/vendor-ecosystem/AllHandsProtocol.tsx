import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  X,
  Users,
  AlertTriangle,
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  Radio,
  Shield
} from 'lucide-react';

interface AllHandsProtocolProps {
  onClose: () => void;
}

const AllHandsProtocol: React.FC<AllHandsProtocolProps> = ({ onClose }) => {
  const [protocolActive, setProtocolActive] = useState(false);
  const [selectedTeams, setSelectedTeams] = useState<string[]>([]);

  const emergencyTeams = [
    {
      id: '1',
      name: 'Emergency Response Team Alpha',
      leader: 'Mike Rodriguez',
      members: 4,
      status: 'available',
      location: 'Sector A',
      specialization: 'Fire & Water Damage',
      eta: '3 minutes'
    },
    {
      id: '2',
      name: 'Emergency Response Team Bravo',
      leader: 'Sarah Johnson',
      members: 3,
      status: 'on-call',
      location: 'Sector B',
      specialization: 'Electrical & HVAC',
      eta: '5 minutes'
    },
    {
      id: '3',
      name: 'Emergency Response Team Charlie',
      leader: 'David Chen',
      members: 5,
      status: 'available',
      location: 'Sector C',
      specialization: 'Security & Structural',
      eta: '7 minutes'
    },
    {
      id: '4',
      name: 'Vendor Emergency Network',
      leader: 'External Coordination',
      members: 12,
      status: 'standby',
      location: 'Regional',
      specialization: 'All Trades',
      eta: '15 minutes'
    }
  ];

  const statusColors = {
    available: 'bg-green-500',
    'on-call': 'bg-yellow-500',
    standby: 'bg-blue-500',
    dispatched: 'bg-red-500'
  };

  const activateProtocol = () => {
    setProtocolActive(true);
    console.log('All Hands Protocol Activated');
  };

  const toggleTeamSelection = (teamId: string) => {
    setSelectedTeams(prev => 
      prev.includes(teamId) 
        ? prev.filter(id => id !== teamId)
        : [...prev, teamId]
    );
  };

  const deploySelectedTeams = () => {
    console.log('Deploying teams:', selectedTeams);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-6xl bg-yellow-900/95 border-yellow-500/50 shadow-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="bg-yellow-500/20 border-b border-yellow-500/30">
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center gap-2">
              <Users className="h-6 w-6 text-yellow-400 animate-pulse" />
              All Hands Emergency Protocol
              {protocolActive && (
                <Badge className="bg-red-500 text-white animate-pulse">
                  ACTIVE
                </Badge>
              )}
            </CardTitle>
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="text-yellow-300 hover:text-white hover:bg-yellow-500/20"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="p-6 space-y-6">
          {/* Protocol Activation */}
          {!protocolActive ? (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-6 text-center">
              <AlertTriangle className="h-12 w-12 text-yellow-400 mx-auto mb-4 animate-pulse" />
              <h3 className="text-xl font-bold text-white mb-2">Emergency Protocol Not Active</h3>
              <p className="text-yellow-200 mb-4">
                Activate All Hands Protocol to coordinate emergency response across all teams and vendors
              </p>
              <Button
                onClick={activateProtocol}
                className="bg-red-600 hover:bg-red-700 text-white text-lg px-8 py-3"
                size="lg"
              >
                <Shield className="h-5 w-5 mr-2" />
                ACTIVATE ALL HANDS PROTOCOL
              </Button>
            </div>
          ) : (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4">
              <div className="flex items-center gap-2 text-red-300">
                <AlertTriangle className="h-5 w-5 animate-pulse" />
                <span className="font-semibold">EMERGENCY PROTOCOL ACTIVE</span>
                <span className="text-sm">- All teams notified</span>
              </div>
            </div>
          )}

          {/* Team Status Overview */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Users className="h-5 w-5" />
              Emergency Response Teams
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {emergencyTeams.map((team) => (
                <div
                  key={team.id}
                  className={`bg-gray-800/50 rounded-lg p-4 border cursor-pointer transition-all ${
                    selectedTeams.includes(team.id)
                      ? 'border-yellow-500 bg-yellow-500/10'
                      : 'border-gray-700 hover:border-gray-600'
                  }`}
                  onClick={() => toggleTeamSelection(team.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-medium text-white mb-1">{team.name}</h4>
                      <p className="text-sm text-gray-400">Led by {team.leader}</p>
                    </div>
                    <Badge className={`${statusColors[team.status as keyof typeof statusColors]} text-white capitalize`}>
                      {team.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-400 mb-3">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      {team.members} members
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      ETA: {team.eta}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {team.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4" />
                      {team.specialization}
                    </div>
                  </div>
                  
                  {protocolActive && (
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        <Phone className="h-3 w-3 mr-1" />
                        Call
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <MessageSquare className="h-3 w-3 mr-1" />
                        Message
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        <Radio className="h-3 w-3 mr-1" />
                        Radio
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Deployment Actions */}
          {protocolActive && selectedTeams.length > 0 && (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-3">
                Deploy Selected Teams ({selectedTeams.length})
              </h3>
              <div className="flex gap-2">
                <Button
                  onClick={deploySelectedTeams}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Emergency Deploy
                </Button>
                <Button className="bg-yellow-600 hover:bg-yellow-700 text-white">
                  <MapPin className="h-4 w-4 mr-2" />
                  Send Coordinates
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Radio className="h-4 w-4 mr-2" />
                  Open Channel
                </Button>
              </div>
            </div>
          )}

          {/* Emergency Communication */}
          {protocolActive && (
            <div className="flex gap-4 pt-4 border-t border-gray-700">
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white flex-1"
              >
                <Phone className="h-4 w-4 mr-2" />
                Emergency Hotline
              </Button>
              <Button
                size="lg"
                className="bg-orange-600 hover:bg-orange-700 text-white flex-1"
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                Broadcast Alert
              </Button>
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white flex-1"
              >
                <Radio className="h-4 w-4 mr-2" />
                Command Center
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AllHandsProtocol;