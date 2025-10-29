import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Smartphone, 
  Camera, 
  Mic, 
  Navigation, 
  Wifi, 
  WifiOff,
  Battery,
  Target,
  Scan,
  Eye,
  MapPin,
  FileSignature
} from 'lucide-react';
import ComputerVisionInterface from './components/ComputerVisionInterface';
import VoiceCommandInterface from './components/VoiceCommandInterface';
import ARGuidanceInterface from './components/ARGuidanceInterface';
import GPSNavigationInterface from './components/GPSNavigationInterface';
import DigitalSignatureInterface from './components/DigitalSignatureInterface';
import OfflineSyncInterface from './components/OfflineSyncInterface';

const MobileFieldExperience: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [deviceCapabilities, setDeviceCapabilities] = useState({
    camera: true,
    gps: true,
    microphone: true,
    ar_support: false,
    nfc: false,
    offline_storage: true
  });
  const [connectionStatus, setConnectionStatus] = useState<'online' | 'offline'>('online');
  const [batteryLevel, setBatteryLevel] = useState(85);

  // Monitor connection status
  useEffect(() => {
    const updateOnlineStatus = () => {
      setConnectionStatus(navigator.onLine ? 'online' : 'offline');
    };

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

  // Mock device capabilities detection
  useEffect(() => {
    const checkDeviceCapabilities = async () => {
      const capabilities = {
        camera: 'mediaDevices' in navigator && 'getUserMedia' in navigator.mediaDevices,
        gps: 'geolocation' in navigator,
        microphone: 'mediaDevices' in navigator,
        ar_support: 'xr' in navigator,
        nfc: 'nfc' in navigator,
        offline_storage: 'serviceWorker' in navigator
      };
      setDeviceCapabilities(capabilities);
    };

    checkDeviceCapabilities();
  }, []);

  const fieldCapabilities = [
    {
      id: 'cv',
      label: 'Computer Vision',
      icon: Eye,
      description: 'AI-powered equipment recognition and diagnosis',
      status: deviceCapabilities.camera ? 'available' : 'unavailable',
      metrics: { accuracy: '94%', speed: '2.3s' }
    },
    {
      id: 'voice',
      label: 'Voice Commands',
      icon: Mic,
      description: 'Hands-free operation with speech recognition',
      status: deviceCapabilities.microphone ? 'available' : 'unavailable',
      metrics: { accuracy: '97%', languages: '15+' }
    },
    {
      id: 'ar',
      label: 'AR Guidance',
      icon: Target,
      description: 'Augmented reality troubleshooting assistance',
      status: deviceCapabilities.ar_support ? 'available' : 'limited',
      metrics: { sessions: '1,247', success: '89%' }
    },
    {
      id: 'navigation',
      label: 'Smart Navigation',
      icon: Navigation,
      description: 'Optimized routing with real-time traffic',
      status: deviceCapabilities.gps ? 'available' : 'unavailable',
      metrics: { accuracy: '±3m', efficiency: '+15%' }
    },
    {
      id: 'signature',
      label: 'Digital Signatures',
      icon: FileSignature,
      description: 'Secure digital documentation and signatures',
      status: 'available',
      metrics: { legal: '100%', speed: '30s' }
    },
    {
      id: 'offline',
      label: 'Offline Sync',
      icon: connectionStatus === 'online' ? Wifi : WifiOff,
      description: 'Work seamlessly without internet connection',
      status: deviceCapabilities.offline_storage ? 'available' : 'unavailable',
      metrics: { capacity: '2GB', sync: 'Auto' }
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'border-green-400 text-green-400';
      case 'limited': return 'border-yellow-400 text-yellow-400';
      case 'unavailable': return 'border-red-400 text-red-400';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Mobile-First Header */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Smartphone className="h-6 w-6 text-blue-400" />
              <div>
                <CardTitle className="text-white">Mobile Field Experience</CardTitle>
                <p className="text-white/60 text-sm">Advanced mobile capabilities for field technicians</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {connectionStatus === 'online' ? (
                <Badge className="border-green-400 text-green-400">
                  <Wifi className="h-3 w-3 mr-1" />
                  Online
                </Badge>
              ) : (
                <Badge className="border-orange-400 text-orange-400">
                  <WifiOff className="h-3 w-3 mr-1" />
                  Offline
                </Badge>
              )}
              <Badge className="border-blue-400 text-blue-400">
                <Battery className="h-3 w-3 mr-1" />
                {batteryLevel}%
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Field Capabilities Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {fieldCapabilities.map((capability) => {
          const Icon = capability.icon;
          return (
            <Card key={capability.id} className="bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15 transition-all cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Icon className="h-5 w-5 text-blue-400" />
                    <h3 className="text-white font-medium">{capability.label}</h3>
                  </div>
                  <Badge variant="outline" className={getStatusColor(capability.status)}>
                    {capability.status}
                  </Badge>
                </div>
                <p className="text-white/70 text-sm mb-3">{capability.description}</p>
                <div className="flex justify-between text-xs">
                  {Object.entries(capability.metrics).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <div className="text-white/60 capitalize">{key}</div>
                      <div className="text-white font-medium">{value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Mobile Field Experience Tabs */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-6 bg-white/10">
              <TabsTrigger value="overview" className="data-[state=active]:bg-blue-600">
                <Smartphone className="h-4 w-4" />
              </TabsTrigger>
              <TabsTrigger value="computer-vision" className="data-[state=active]:bg-green-600">
                <Eye className="h-4 w-4" />
              </TabsTrigger>
              <TabsTrigger value="voice" className="data-[state=active]:bg-purple-600">
                <Mic className="h-4 w-4" />
              </TabsTrigger>
              <TabsTrigger value="ar-guidance" className="data-[state=active]:bg-orange-600">
                <Target className="h-4 w-4" />
              </TabsTrigger>
              <TabsTrigger value="navigation" className="data-[state=active]:bg-indigo-600">
                <Navigation className="h-4 w-4" />
              </TabsTrigger>
              <TabsTrigger value="offline" className="data-[state=active]:bg-red-600">
                <WifiOff className="h-4 w-4" />
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6">
              <div className="text-center space-y-4">
                <h3 className="text-white text-lg font-semibold">Mobile-First Field Operations</h3>
                <p className="text-white/70">
                  Revolutionary mobile platform combining AI, AR, voice commands, and offline capabilities 
                  for the ultimate field technician experience.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">127</div>
                    <div className="text-white/60 text-sm">Active Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">94%</div>
                    <div className="text-white/60 text-sm">Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">2.3s</div>
                    <div className="text-white/60 text-sm">Avg Response</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">15+</div>
                    <div className="text-white/60 text-sm">Languages</div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="computer-vision" className="mt-6">
              <ComputerVisionInterface />
            </TabsContent>

            <TabsContent value="voice" className="mt-6">
              <VoiceCommandInterface />
            </TabsContent>

            <TabsContent value="ar-guidance" className="mt-6">
              <ARGuidanceInterface />
            </TabsContent>

            <TabsContent value="navigation" className="mt-6">
              <GPSNavigationInterface />
            </TabsContent>

            <TabsContent value="offline" className="mt-6">
              <OfflineSyncInterface connectionStatus={connectionStatus} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default MobileFieldExperience;