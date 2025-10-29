import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Cpu, 
  Home, 
  Mic, 
  Eye,
  Smartphone,
  Wifi,
  Camera,
  Headphones,
  Settings,
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';
import IoTSensorDashboard from './IoTSensorDashboard';
import SmartHomeIntegration from './SmartHomeIntegration';
import VoiceAssistantPanel from './VoiceAssistantPanel';
import ARTroubleshootingHub from './ARTroubleshootingHub';
import MobileCapabilitiesPanel from './MobileCapabilitiesPanel';

const AdvancedIntegrationHub: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState('iot');

  // Mock integration status data
  const integrationStatus = {
    iot: { active: 24, pending: 3, error: 1 },
    smartHome: { active: 18, pending: 2, error: 0 },
    voice: { active: 156, pending: 0, error: 2 },
    ar: { active: 8, pending: 1, error: 0 },
    mobile: { active: 34, pending: 0, error: 1 }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Advanced Integration Hub
          </CardTitle>
          <p className="text-white/60">
            IoT sensors, smart home connectivity, voice commands, AR assistance, and advanced mobile capabilities
          </p>
        </CardHeader>
      </Card>

      {/* Integration Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">IoT Sensors</p>
                <p className="text-2xl font-bold text-white">{integrationStatus.iot.active}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Activity className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 text-sm">Active</span>
                </div>
              </div>
              <Cpu className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Smart Home</p>
                <p className="text-2xl font-bold text-white">{integrationStatus.smartHome.active}</p>
                <div className="flex items-center gap-1 mt-1">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-green-400 text-sm">Connected</span>
                </div>
              </div>
              <Home className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Voice Commands</p>
                <p className="text-2xl font-bold text-white">{integrationStatus.voice.active}</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-4 w-4 text-blue-400" />
                  <span className="text-blue-400 text-sm">Today</span>
                </div>
              </div>
              <Mic className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">AR Sessions</p>
                <p className="text-2xl font-bold text-white">{integrationStatus.ar.active}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Eye className="h-4 w-4 text-cyan-400" />
                  <span className="text-cyan-400 text-sm">Active</span>
                </div>
              </div>
              <Camera className="h-8 w-8 text-cyan-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Mobile Users</p>
                <p className="text-2xl font-bold text-white">{integrationStatus.mobile.active}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Smartphone className="h-4 w-4 text-orange-400" />
                  <span className="text-orange-400 text-sm">Online</span>
                </div>
              </div>
              <Wifi className="h-8 w-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Integration Tabs */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-5 bg-white/10">
              <TabsTrigger value="iot" className="data-[state=active]:bg-blue-600">
                <Cpu className="h-4 w-4 mr-2" />
                IoT Sensors
              </TabsTrigger>
              <TabsTrigger value="smart-home" className="data-[state=active]:bg-green-600">
                <Home className="h-4 w-4 mr-2" />
                Smart Home
              </TabsTrigger>
              <TabsTrigger value="voice" className="data-[state=active]:bg-purple-600">
                <Mic className="h-4 w-4 mr-2" />
                Voice Control
              </TabsTrigger>
              <TabsTrigger value="ar" className="data-[state=active]:bg-cyan-600">
                <Eye className="h-4 w-4 mr-2" />
                AR/VR
              </TabsTrigger>
              <TabsTrigger value="mobile" className="data-[state=active]:bg-orange-600">
                <Smartphone className="h-4 w-4 mr-2" />
                Mobile
              </TabsTrigger>
            </TabsList>

            <TabsContent value="iot" className="mt-6">
              <IoTSensorDashboard />
            </TabsContent>

            <TabsContent value="smart-home" className="mt-6">
              <SmartHomeIntegration />
            </TabsContent>

            <TabsContent value="voice" className="mt-6">
              <VoiceAssistantPanel />
            </TabsContent>

            <TabsContent value="ar" className="mt-6">
              <ARTroubleshootingHub />
            </TabsContent>

            <TabsContent value="mobile" className="mt-6">
              <MobileCapabilitiesPanel />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdvancedIntegrationHub;