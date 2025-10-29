
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, 
  Phone, 
  MapPin, 
  Clock, 
  X,
  Zap,
  Users
} from 'lucide-react';

interface EmergencyDispatchProps {
  onClose: () => void;
}

const EmergencyDispatch: React.FC<EmergencyDispatchProps> = ({ onClose }) => {
  const [selectedEmergency, setSelectedEmergency] = useState<string | null>(null);

  const emergencyTypes = [
    { id: 'fire', label: 'Fire Emergency', color: 'bg-red-500', icon: AlertTriangle },
    { id: 'flood', label: 'Water Emergency', color: 'bg-blue-500', icon: AlertTriangle },
    { id: 'electrical', label: 'Electrical Hazard', color: 'bg-yellow-500', icon: Zap },
    { id: 'gas', label: 'Gas Leak', color: 'bg-orange-500', icon: AlertTriangle },
    { id: 'security', label: 'Security Issue', color: 'bg-purple-500', icon: AlertTriangle },
    { id: 'medical', label: 'Medical Emergency', color: 'bg-pink-500', icon: Phone }
  ];

  const availableTeam = [
    { id: '1', name: 'Mike Rodriguez', distance: '0.3 miles', eta: '2 mins', skills: ['Emergency Response', 'HVAC'] },
    { id: '2', name: 'Sarah Johnson', distance: '0.8 miles', eta: '4 mins', skills: ['Plumbing', 'Emergency Response'] },
    { id: '3', name: 'David Chen', distance: '1.2 miles', eta: '6 mins', skills: ['Electrical', 'Security'] }
  ];

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl bg-red-900/95 border-red-500/50 shadow-2xl">
        <CardHeader className="bg-red-500/20 border-b border-red-500/30">
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center gap-2">
              <AlertTriangle className="h-6 w-6 text-red-400 animate-pulse" />
              Emergency Dispatch Protocol
            </CardTitle>
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="text-red-300 hover:text-white hover:bg-red-500/20"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="p-6 space-y-6">
          {/* Emergency Type Selection */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Select Emergency Type</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {emergencyTypes.map((type) => {
                const IconComponent = type.icon;
                return (
                  <Button
                    key={type.id}
                    onClick={() => setSelectedEmergency(type.id)}
                    variant={selectedEmergency === type.id ? "default" : "outline"}
                    className={`h-16 flex flex-col items-center gap-1 ${
                      selectedEmergency === type.id 
                        ? `${type.color} text-white` 
                        : 'text-gray-300 border-gray-600 hover:bg-gray-800'
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                    <span className="text-xs">{type.label}</span>
                  </Button>
                );
              })}
            </div>
          </div>

          {selectedEmergency && (
            <>
              {/* Location Input */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Emergency Location
                  </label>
                  <div className="flex items-center gap-2 bg-gray-800 rounded-lg p-3">
                    <MapPin className="h-4 w-4 text-red-400" />
                    <span className="text-white">Building A, Unit 205</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Estimated Response Time
                  </label>
                  <div className="flex items-center gap-2 bg-gray-800 rounded-lg p-3">
                    <Clock className="h-4 w-4 text-yellow-400" />
                    <span className="text-white">2-4 minutes</span>
                  </div>
                </div>
              </div>

              {/* Available Team Members */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Available Emergency Response Team
                </h3>
                <div className="space-y-3">
                  {availableTeam.map((member) => (
                    <div
                      key={member.id}
                      className="bg-gray-800/50 rounded-lg p-4 border border-gray-700"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-white">{member.name}</h4>
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <span>{member.distance} away</span>
                            <span>ETA: {member.eta}</span>
                          </div>
                          <div className="flex gap-1 mt-2">
                            {member.skills.map((skill) => (
                              <Badge key={skill} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Button
                          size="sm"
                          className="bg-red-600 hover:bg-red-700 text-white"
                        >
                          Dispatch
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emergency Actions */}
              <div className="flex gap-4 pt-4 border-t border-gray-700">
                <Button
                  size="lg"
                  className="bg-red-600 hover:bg-red-700 text-white flex-1"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call 911
                </Button>
                <Button
                  size="lg"
                  className="bg-orange-600 hover:bg-orange-700 text-white flex-1"
                >
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Alert All Teams
                </Button>
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white flex-1"
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Send Location
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default EmergencyDispatch;
