import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Video, 
  Phone, 
  MessageSquare,
  Mail,
  Globe,
  Mic,
  Camera,
  Share,
  Users,
  Play,
  Pause,
  Volume2,
  Settings,
  Plus
} from 'lucide-react';
import { toast } from 'sonner';

interface ActiveStream {
  id: string;
  vendorName: string;
  propertyName: string;
  streamType: 'video' | 'audio' | 'screen';
  status: 'live' | 'paused' | 'recording';
  viewers: number;
  duration: string;
}

interface CommunicationChannel {
  id: string;
  type: 'sms' | 'email' | 'video' | 'voice' | 'whatsapp';
  participants: string[];
  status: 'active' | 'idle';
  lastActivity: string;
}

const OmnichannelCommunications: React.FC = () => {
  const [activeStreams, setActiveStreams] = useState<ActiveStream[]>([
    {
      id: '1',
      vendorName: 'AquaFix Pro Solutions',
      propertyName: 'Sunset Gardens Apt 3A',
      streamType: 'video',
      status: 'live',
      viewers: 3,
      duration: '12:34'
    },
    {
      id: '2',
      vendorName: 'Elite HVAC Services',
      propertyName: 'Downtown Lofts Unit 5B',
      streamType: 'video',
      status: 'recording',
      viewers: 1,
      duration: '08:17'
    }
  ]);

  const [channels, setChannels] = useState<CommunicationChannel[]>([
    {
      id: '1',
      type: 'video',
      participants: ['Property Manager', 'Tenant', 'Insurance Adjuster'],
      status: 'active',
      lastActivity: '2 mins ago'
    },
    {
      id: '2',
      type: 'sms',
      participants: ['Tenant', 'Vendor Tech'],
      status: 'active',
      lastActivity: '5 mins ago'
    }
  ]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const handleStartVideoCall = () => {
    toast.success('Starting video conference with all stakeholders');
  };

  const handleStartRecording = () => {
    setIsRecording(!isRecording);
    toast.info(isRecording ? 'Recording stopped' : 'Recording started');
  };

  const handleTranslate = (text: string, targetLang: string) => {
    // Mock translation functionality
    toast.info(`Translating message to ${targetLang}`);
  };

  const handleShareScreen = () => {
    toast.info('Screen sharing initiated');
  };

  return (
    <div className="space-y-6">
      {/* Communication Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-500/10 border-blue-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Video className="h-8 w-8 text-blue-400" />
              <div>
                <p className="text-sm text-blue-300">Live Streams</p>
                <p className="text-lg font-bold text-blue-400">{activeStreams.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-500/10 border-green-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-8 w-8 text-green-400" />
              <div>
                <p className="text-sm text-green-300">Active Chats</p>
                <p className="text-lg font-bold text-green-400">12</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-purple-500/10 border-purple-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Globe className="h-8 w-8 text-purple-400" />
              <div>
                <p className="text-sm text-purple-300">Languages</p>
                <p className="text-lg font-bold text-purple-400">8</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-500/10 border-orange-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-orange-400" />
              <div>
                <p className="text-sm text-orange-300">Connected Users</p>
                <p className="text-lg font-bold text-orange-400">47</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Live Video Streams */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Video className="h-5 w-5 text-blue-400" />
                Live Job Site Streams
              </CardTitle>
              <p className="text-muted-foreground">
                Real-time video feeds from active job sites with multi-stakeholder viewing
              </p>
            </div>
            <Button onClick={handleStartVideoCall} className="bg-blue-600 hover:bg-blue-700">
              <Video className="h-4 w-4 mr-2" />
              Start Conference
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {activeStreams.map((stream) => (
            <Card key={stream.id} className="border-l-4 border-l-blue-500">
              <CardContent className="p-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-lg">{stream.vendorName}</h3>
                    <p className="text-sm text-muted-foreground">{stream.propertyName}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <Badge variant={stream.status === 'live' ? 'destructive' : 'default'}>
                        {stream.status === 'live' && <div className="w-2 h-2 bg-red-500 rounded-full mr-1 animate-pulse" />}
                        {stream.status.toUpperCase()}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {stream.viewers} viewers • {stream.duration}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={handleStartRecording}
                      variant="outline"
                      size="sm"
                    >
                      {isRecording ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    <Button
                      onClick={handleShareScreen}
                      variant="outline"
                      size="sm"
                    >
                      <Share className="h-4 w-4" />
                    </Button>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      <Camera className="h-4 w-4 mr-1" />
                      Join
                    </Button>
                  </div>
                </div>
                
                {/* Mock video player */}
                <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center mb-4">
                  <div className="text-center">
                    <Video className="h-16 w-16 text-gray-600 mx-auto mb-2" />
                    <p className="text-gray-500">Live Stream: {stream.propertyName}</p>
                    <p className="text-sm text-gray-600">{stream.vendorName}</p>
                  </div>
                </div>

                {/* Stream controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm">
                      <Volume2 className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Mic className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">
                      HD Quality
                    </Badge>
                    <Badge variant="outline">
                      Recording: ON
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Omnichannel Communication Hub */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Multi-Language Communication */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-purple-400" />
              Multi-Language Hub
            </CardTitle>
            <p className="text-muted-foreground">
              Real-time translation and communication across all channels
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <select 
                  className="bg-background border border-border rounded px-3 py-2"
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="zh">Chinese</option>
                </select>
                <Button size="sm">
                  Auto-Translate
                </Button>
              </div>
              
              <div className="bg-gray-900 rounded p-3">
                <p className="text-sm text-gray-300 mb-2">Original (English):</p>
                <p className="text-white">"The plumbing repair has been completed successfully."</p>
              </div>
              
              <div className="bg-blue-900/30 rounded p-3">
                <p className="text-sm text-blue-300 mb-2">Translated (Spanish):</p>
                <p className="text-blue-100">"La reparación de plomería se ha completado exitosamente."</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button className="flex-1" variant="outline" size="sm">
                <MessageSquare className="h-4 w-4 mr-2" />
                Send SMS
              </Button>
              <Button className="flex-1" variant="outline" size="sm">
                <Mail className="h-4 w-4 mr-2" />
                Send Email
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Communication Channels */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-green-400" />
              Active Channels
            </CardTitle>
            <p className="text-muted-foreground">
              Multi-channel communication management
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {channels.map((channel) => (
              <div key={channel.id} className="flex items-center justify-between p-3 bg-gray-900/50 rounded-lg">
                <div className="flex items-center gap-3">
                  {channel.type === 'video' && <Video className="h-5 w-5 text-blue-400" />}
                  {channel.type === 'sms' && <MessageSquare className="h-5 w-5 text-green-400" />}
                  {channel.type === 'email' && <Mail className="h-5 w-5 text-orange-400" />}
                  {channel.type === 'voice' && <Phone className="h-5 w-5 text-purple-400" />}
                  
                  <div>
                    <p className="font-medium capitalize">{channel.type} Channel</p>
                    <p className="text-sm text-muted-foreground">
                      {channel.participants.join(', ')}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <Badge variant={channel.status === 'active' ? 'default' : 'secondary'}>
                    {channel.status}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">
                    {channel.lastActivity}
                  </p>
                </div>
              </div>
            ))}
            
            <Button className="w-full" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Add New Channel
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OmnichannelCommunications;