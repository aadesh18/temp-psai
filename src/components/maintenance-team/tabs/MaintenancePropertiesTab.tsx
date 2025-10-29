import React from 'react';
import { User } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Building, MapPin, Key, Eye, EyeOff } from 'lucide-react';

interface MaintenancePropertiesTabProps {
  user: User | null;
}

const MaintenancePropertiesTab: React.FC<MaintenancePropertiesTabProps> = ({ user }) => {
  const [showAccessCodes, setShowAccessCodes] = React.useState<{ [key: string]: boolean }>({});

  // Mock data - will be replaced with real data hooks
  const properties = [
    {
      id: '1',
      name: 'Sunset Apartments',
      address: '123 Main St, Downtown',
      units: 24,
      activeJobs: 3,
      accessCodes: [
        { type: 'key', value: 'Master Key #45', location: 'Front desk lockbox' },
        { type: 'code', value: '8547', location: 'Main entrance keypad' }
      ]
    },
    {
      id: '2',
      name: 'Downtown Plaza',
      address: '456 Business Ave, Center City',
      units: 12,
      activeJobs: 1,
      accessCodes: [
        { type: 'fob', value: 'Blue FOB #12', location: 'Security office' },
        { type: 'code', value: '2468', location: 'Service entrance' }
      ]
    },
    {
      id: '3',
      name: 'Garden View Complex',
      address: '789 Garden Rd, Westside',
      units: 36,
      activeJobs: 5,
      accessCodes: [
        { type: 'combination', value: '15-20-35', location: 'Maintenance shed' },
        { type: 'key', value: 'Gold Key Set', location: 'Property manager office' }
      ]
    }
  ];

  const toggleAccessCode = (propertyId: string) => {
    setShowAccessCodes(prev => ({
      ...prev,
      [propertyId]: !prev[propertyId]
    }));
  };

  const getAccessTypeIcon = (type: string) => {
    switch (type) {
      case 'key':
        return <Key className="h-4 w-4" />;
      case 'code':
        return <span className="text-xs font-mono">#</span>;
      case 'fob':
        return <span className="text-xs font-bold">FOB</span>;
      case 'combination':
        return <span className="text-xs font-mono">⊕</span>;
      default:
        return <Key className="h-4 w-4" />;
    }
  };

  const canViewAccessCodes = user?.role && [
    'maintenance_tech', 
    'maintenance_supervisor', 
    'maintenance_coordinator', 
    'maintenance_director'
  ].includes(user.role);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white">Properties</h2>
          <p className="text-white/80 text-sm">
            Access information and property details
          </p>
        </div>
      </div>

      {/* Properties List */}
      <div className="space-y-3">
        {properties.map((property) => (
          <Card key={property.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-1">{property.name}</h3>
                  <div className="flex items-center text-sm text-white/80 mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    {property.address}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-white/70">
                    <span>{property.units} units</span>
                    <span>{property.activeJobs} active jobs</span>
                  </div>
                </div>
                <Badge className="bg-blue-600 text-white">
                  {property.activeJobs > 0 ? `${property.activeJobs} Active` : 'No Jobs'}
                </Badge>
              </div>

              {/* Access Codes Section */}
              {canViewAccessCodes && (
                <div className="pt-3 border-t border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white font-medium flex items-center">
                      <Key className="h-4 w-4 mr-2" />
                      Access Information
                    </h4>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleAccessCode(property.id)}
                      className="text-white/80 hover:text-white"
                    >
                      {showAccessCodes[property.id] ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  
                  {showAccessCodes[property.id] && (
                    <div className="space-y-2">
                      {property.accessCodes.map((access, index) => (
                        <div key={index} className="bg-white/5 rounded-lg p-3 border border-white/10">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              {getAccessTypeIcon(access.type)}
                              <span className="text-white font-mono text-sm">{access.value}</span>
                            </div>
                            <Badge className="bg-gray-600 text-white text-xs capitalize">
                              {access.type}
                            </Badge>
                          </div>
                          <p className="text-xs text-white/70 mt-1">{access.location}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="flex justify-between items-center pt-3 border-t border-white/10 mt-3">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                  View Jobs
                </Button>
                <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                  Create Request
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-3">
            <div className="flex items-center space-x-2">
              <Building className="h-6 w-6 text-blue-400" />
              <div>
                <p className="text-lg font-bold text-white">{properties.length}</p>
                <p className="text-xs text-white/80">Properties</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-3">
            <div className="flex items-center space-x-2">
              <Key className="h-6 w-6 text-green-400" />
              <div>
                <p className="text-lg font-bold text-white">
                  {properties.reduce((sum, p) => sum + p.accessCodes.length, 0)}
                </p>
                <p className="text-xs text-white/80">Access Points</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Notice */}
      <Card className="bg-yellow-900/30 backdrop-blur-md border-yellow-500/50">
        <CardContent className="p-4">
          <div className="flex items-start space-x-2">
            <Key className="h-5 w-5 text-yellow-400 mt-0.5" />
            <div>
              <h3 className="font-semibold text-white mb-1">Security Notice</h3>
              <p className="text-white/80 text-sm">
                Access codes are sensitive information. Only share with authorized personnel and report any security concerns immediately.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MaintenancePropertiesTab;