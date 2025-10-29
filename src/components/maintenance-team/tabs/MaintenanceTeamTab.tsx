import React from 'react';
import { User } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, MapPin, Clock, Phone, Award } from 'lucide-react';

interface MaintenanceTeamTabProps {
  user: User | null;
}

const MaintenanceTeamTab: React.FC<MaintenanceTeamTabProps> = ({ user }) => {
  // Mock data - will be replaced with real data hooks
  const teamMembers = [
    {
      id: '1',
      name: 'John Smith',
      role: 'maintenance_tech',
      status: 'on_job',
      currentLocation: 'Sunset Apartments',
      phone: '(555) 123-4567',
      email: 'john.smith@company.com',
      skills: ['HVAC', 'Electrical', 'Plumbing'],
      certifications: ['EPA 608', 'OSHA 10'],
      activeJobs: 2,
      completedToday: 3,
      rating: 4.8
    },
    {
      id: '2',
      name: 'Jane Doe',
      role: 'maintenance_tech',
      status: 'available',
      currentLocation: 'Office',
      phone: '(555) 234-5678',
      email: 'jane.doe@company.com',
      skills: ['Electrical', 'Carpentry', 'Painting'],
      certifications: ['Electrical License', 'OSHA 30'],
      activeJobs: 1,
      completedToday: 4,
      rating: 4.9
    },
    {
      id: '3',
      name: 'Mike Johnson',
      role: 'maintenance_supervisor',
      status: 'en_route',
      currentLocation: 'Downtown Plaza',
      phone: '(555) 345-6789',
      email: 'mike.johnson@company.com',
      skills: ['All Trades', 'Management', 'Safety'],
      certifications: ['Supervisor License', 'CPR/First Aid'],
      activeJobs: 0,
      completedToday: 2,
      rating: 4.7
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return <Badge className="bg-green-600 text-white">Available</Badge>;
      case 'on_job':
        return <Badge className="bg-blue-600 text-white">On Job</Badge>;
      case 'en_route':
        return <Badge className="bg-yellow-600 text-white">En Route</Badge>;
      case 'break':
        return <Badge className="bg-orange-600 text-white">On Break</Badge>;
      case 'offline':
        return <Badge className="bg-gray-600 text-white">Offline</Badge>;
      default:
        return <Badge className="bg-gray-600 text-white">{status}</Badge>;
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'maintenance_director':
        return <Badge className="bg-purple-600 text-white">Director</Badge>;
      case 'maintenance_coordinator':
        return <Badge className="bg-blue-600 text-white">Coordinator</Badge>;
      case 'maintenance_supervisor':
        return <Badge className="bg-green-600 text-white">Supervisor</Badge>;
      case 'maintenance_tech':
        return <Badge className="bg-orange-600 text-white">Technician</Badge>;
      default:
        return <Badge className="bg-gray-600 text-white">Staff</Badge>;
    }
  };

  const canManageTeam = user?.role && ['maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director'].includes(user.role);

  // Filter team members based on user role
  const visibleTeamMembers = user?.role === 'maintenance_tech' 
    ? teamMembers.filter(member => member.id === user.id)
    : teamMembers;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white">Team</h2>
          <p className="text-white/80 text-sm">
            {canManageTeam ? 'Manage your maintenance team' : 'Your team information'}
          </p>
        </div>
        {canManageTeam && (
          <Button 
            className="bg-white/20 hover:bg-white/30 text-white border-white/30"
            size="sm"
          >
            Manage Team
          </Button>
        )}
      </div>

      {/* Team Overview */}
      {canManageTeam && (
        <div className="grid grid-cols-2 gap-3">
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-3">
              <div className="flex items-center space-x-2">
                <Users className="h-6 w-6 text-blue-400" />
                <div>
                  <p className="text-lg font-bold text-white">{teamMembers.length}</p>
                  <p className="text-xs text-white/80">Team Members</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-3">
              <div className="flex items-center space-x-2">
                <Clock className="h-6 w-6 text-green-400" />
                <div>
                  <p className="text-lg font-bold text-white">
                    {teamMembers.filter(m => m.status === 'available').length}
                  </p>
                  <p className="text-xs text-white/80">Available</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Team Members */}
      <div className="space-y-3">
        {visibleTeamMembers.map((member) => (
          <Card key={member.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-semibold text-white">{member.name}</h3>
                    {getRoleBadge(member.role)}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-white/80 mb-2">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {member.currentLocation}
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-1" />
                      {member.phone}
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-white/70">
                    <span>{member.activeJobs} active jobs</span>
                    <span>{member.completedToday} completed today</span>
                    <div className="flex items-center">
                      <Award className="h-4 w-4 mr-1" />
                      {member.rating}/5.0
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  {getStatusBadge(member.status)}
                </div>
              </div>

              {/* Skills and Certifications */}
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-white/60 mb-1">Skills:</p>
                  <div className="flex flex-wrap gap-1">
                    {member.skills.map((skill, index) => (
                      <Badge key={index} className="bg-blue-700 text-white text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs text-white/60 mb-1">Certifications:</p>
                  <div className="flex flex-wrap gap-1">
                    {member.certifications.map((cert, index) => (
                      <Badge key={index} className="bg-green-700 text-white text-xs">
                        {cert}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-between items-center pt-3 border-t border-white/10 mt-3">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                  Contact
                </Button>
                {canManageTeam && member.id !== user?.id && (
                  <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                    Assign Job
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Team Management Actions */}
      {canManageTeam && (
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Team Management
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              Schedule Team
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              Performance Review
            </Button>
            <Button className="bg-orange-600 hover:bg-orange-700 text-white">
              Training Records
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Team Reports
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MaintenanceTeamTab;