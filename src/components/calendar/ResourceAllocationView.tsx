
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Users, MapPin, Clock, Star } from 'lucide-react';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';
import { VendorLocation } from '@/components/maintenance/vendor-ecosystem/types';
import { MaintenanceRequest } from '@/types';

interface ResourceAllocationViewProps {
  teamMembers: MaintenanceTeamMember[];
  vendors: VendorLocation[];
  workOrders: MaintenanceRequest[];
}

const ResourceAllocationView: React.FC<ResourceAllocationViewProps> = ({
  teamMembers,
  vendors,
  workOrders
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'bg-green-500';
      case 'on_job': return 'bg-red-500';
      case 'en_route': return 'bg-blue-500';
      case 'break': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getWorkloadForMember = (memberId: string) => {
    return workOrders.filter(wo => 
      wo.assignedTo === memberId && 
      ['pending', 'in_progress', 'scheduled'].includes(wo.status)
    ).length;
  };

  const getWorkloadForVendor = (vendorId: string) => {
    return workOrders.filter(wo => 
      wo.assignedVendor === vendorId && 
      ['pending', 'in_progress', 'scheduled'].includes(wo.status)
    ).length;
  };

  return (
    <div className="bg-card/50 backdrop-blur-xl rounded-xl border border-red-500/20 p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Members */}
        <Card className="bg-gray-700/30 border-gray-600/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Users className="h-5 w-5 text-blue-400" />
              Team Members ({teamMembers.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {teamMembers.map((member) => {
              const workload = getWorkloadForMember(member.id);
              return (
                <div key={member.id} className="p-3 bg-card/50 rounded-lg border border-gray-600/30">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-blue-600 text-foreground">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-foreground">{member.name}</span>
                        <Badge className={`${getStatusColor(member.status)} text-foreground text-xs`}>
                          {member.status}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>
                            {member.shift_start && member.shift_end 
                              ? `${member.shift_start} - ${member.shift_end}` 
                              : 'Shift not set'
                            }
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          <span>Zone {member.id.slice(-1)}</span>
                        </div>
                      </div>
                      
                      <div className="mt-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-muted-foreground">Workload</span>
                          <span className="text-foreground">{workload} tasks</span>
                        </div>
                        <div className="w-full bg-gray-600 rounded-full h-1.5 mt-1">
                          <div 
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              workload > 5 ? 'bg-red-500' : 
                              workload > 3 ? 'bg-yellow-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${Math.min((workload / 8) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Skills */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {member.skills && Array.isArray(member.skills) && member.skills.length > 0
                      ? member.skills.slice(0, 3).map((skillObj: any, index: number) => (
                          <Badge key={index} variant="outline" className="text-xs text-gray-300 border-gray-500">
                            {typeof skillObj === 'object' ? skillObj.skill : skillObj}
                          </Badge>
                        ))
                      : member.certifications?.slice(0, 3).map((cert, index) => (
                          <Badge key={index} variant="outline" className="text-xs text-gray-300 border-gray-500">
                            {cert}
                          </Badge>
                        ))
                    }
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Vendors */}
        <Card className="bg-gray-700/30 border-gray-600/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <Star className="h-5 w-5 text-yellow-400" />
              Vendor Network ({vendors.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {vendors.map((vendor) => {
              const workload = getWorkloadForVendor(vendor.id);
              return (
                <div key={vendor.id} className="p-3 bg-card/50 rounded-lg border border-gray-600/30">
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-foreground">{vendor.name || 'Vendor'}</span>
                        <Badge className={`${
                          vendor.status === 'available' ? 'bg-green-500' :
                          vendor.status === 'working' ? 'bg-blue-500' : 'bg-gray-500'
                        } text-foreground text-xs`}>
                          {vendor.status}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          <span>{vendor.distance}mi away</span>
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 text-yellow-400" />
                          <span>{vendor.inSITE22Score}/100</span>
                        </div>
                      </div>
                      
                      <div className="mb-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-muted-foreground">Active Jobs</span>
                          <span className="text-foreground">{workload} jobs</span>
                        </div>
                        <div className="w-full bg-gray-600 rounded-full h-1.5 mt-1">
                          <div 
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              workload > 3 ? 'bg-red-500' : 
                              workload > 1 ? 'bg-yellow-500' : 'bg-green-500'
                            }`}
                            style={{ width: `${Math.min((workload / 5) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                      
                      {/* Category */}
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="outline" className="text-xs text-gray-300 border-gray-500">
                          {vendor.category || 'General'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ResourceAllocationView;
