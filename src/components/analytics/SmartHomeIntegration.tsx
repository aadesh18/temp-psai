import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Home, 
  Lightbulb, 
  Shield,
  Thermometer,
  Camera,
  Lock,
  Wifi,
  CheckCircle,
  AlertTriangle,
  Clock,
  Plus,
  Settings
} from 'lucide-react';

const SmartHomeIntegration: React.FC = () => {
  const [devices, setDevices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock smart home device data
    const mockDevices = [
      {
        id: '1',
        device_type: 'smart_thermostat',
        device_name: 'Main Thermostat',
        manufacturer: 'Nest',
        model: 'Learning Thermostat 4th Gen',
        location: 'Living Room',
        current_state: { temperature: 72, mode: 'auto', target: 74 },
        is_online: true,
        last_communication_at: new Date(),
        capabilities: ['temperature_control', 'scheduling', 'learning']
      },
      {
        id: '2',
        device_type: 'smart_lock',
        device_name: 'Front Door Lock',
        manufacturer: 'August',
        model: 'Smart Lock Pro',
        location: 'Front Entrance',
        current_state: { locked: true, battery: 85 },
        is_online: true,
        last_communication_at: new Date(),
        capabilities: ['remote_lock', 'auto_lock', 'access_codes']
      },
      {
        id: '3',
        device_type: 'security_camera',
        device_name: 'Entrance Camera',
        manufacturer: 'Ring',
        model: 'Video Doorbell Pro 2',
        location: 'Front Door',
        current_state: { recording: true, motion_detected: false },
        is_online: true,
        last_communication_at: new Date(),
        capabilities: ['video_recording', 'motion_detection', 'two_way_audio']
      },
      {
        id: '4',
        device_type: 'smart_lighting',
        device_name: 'Kitchen Lights',
        manufacturer: 'Philips Hue',
        model: 'White and Color Ambiance',
        location: 'Kitchen',
        current_state: { on: true, brightness: 80, color: 'warm_white' },
        is_online: false,
        last_communication_at: new Date(Date.now() - 300000),
        capabilities: ['dimming', 'color_changing', 'scheduling']
      }
    ];

    setDevices(mockDevices);
    setLoading(false);
  }, []);

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'smart_thermostat': return <Thermometer className="h-5 w-5" />;
      case 'smart_lock': return <Lock className="h-5 w-5" />;
      case 'security_camera': return <Camera className="h-5 w-5" />;
      case 'smart_lighting': return <Lightbulb className="h-5 w-5" />;
      default: return <Home className="h-5 w-5" />;
    }
  };

  const getStatusColor = (isOnline: boolean) => {
    return isOnline ? 'border-green-400 text-green-400' : 'border-red-400 text-red-400';
  };

  const summaryStats = {
    total: devices.length,
    online: devices.filter(d => d.is_online).length,
    offline: devices.filter(d => !d.is_online).length,
    types: [...new Set(devices.map(d => d.device_type))].length
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-white/20 rounded w-1/4 mb-2"></div>
                <div className="h-6 bg-white/20 rounded w-1/2 mb-4"></div>
                <div className="h-4 bg-white/20 rounded w-3/4"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Home className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">Total Devices</p>
                <p className="text-white font-semibold">{summaryStats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Online</p>
                <p className="text-white font-semibold">{summaryStats.online}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              <div>
                <p className="text-white/60 text-sm">Offline</p>
                <p className="text-white font-semibold">{summaryStats.offline}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-purple-400" />
              <div>
                <p className="text-white/60 text-sm">Device Types</p>
                <p className="text-white font-semibold">{summaryStats.types}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Device Button */}
      <div className="flex justify-between items-center">
        <h3 className="text-white text-lg font-semibold">Smart Home Devices</h3>
        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Device
        </Button>
      </div>

      {/* Devices List */}
      <div className="space-y-4">
        {devices.map((device) => (
          <Card key={device.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    {getDeviceIcon(device.device_type)}
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{device.device_name}</h4>
                    <p className="text-white/70 text-sm">{device.manufacturer} {device.model}</p>
                    <p className="text-white/60 text-xs">{device.location}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getStatusColor(device.is_online)}>
                    {device.is_online ? 'Online' : 'Offline'}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Wifi className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">Connection</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {device.is_online ? (
                      <CheckCircle className="h-4 w-4 text-green-400" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-400" />
                    )}
                    <span className="text-white font-medium text-sm">
                      {device.is_online ? 'Connected' : 'Disconnected'}
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-purple-400" />
                    <span className="text-white/80 text-sm">Last Seen</span>
                  </div>
                  <p className="text-white font-medium text-sm">
                    {device.last_communication_at.toLocaleTimeString()}
                  </p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Settings className="h-4 w-4 text-orange-400" />
                    <span className="text-white/80 text-sm">Capabilities</span>
                  </div>
                  <p className="text-white font-medium text-sm">
                    {device.capabilities.length} features
                  </p>
                </div>
              </div>

              {/* Device State Information */}
              <div className="p-3 bg-white/5 rounded-lg mb-4">
                <h5 className="text-white/80 font-medium mb-2">Current State</h5>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                  {Object.entries(device.current_state).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-white/60 capitalize">{key.replace('_', ' ')}:</span>
                      <span className="text-white font-medium">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Capabilities */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-2">Capabilities</h5>
                <div className="flex flex-wrap gap-2">
                  {device.capabilities.map((capability: string) => (
                    <Badge key={capability} variant="outline" className="border-blue-400 text-blue-400 text-xs">
                      {capability.replace('_', ' ')}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  Control Device
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  View History
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SmartHomeIntegration;