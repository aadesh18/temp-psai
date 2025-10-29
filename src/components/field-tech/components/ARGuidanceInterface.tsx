import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Target, 
  Eye, 
  Video, 
  Users, 
  Play,
  Pause,
  Square,
  Maximize,
  Share,
  HelpCircle
} from 'lucide-react';

const ARGuidanceInterface: React.FC = () => {
  const [arSessionActive, setArSessionActive] = useState(false);
  const [expertConnected, setExpertConnected] = useState(false);
  const [sessionProgress, setSessionProgress] = useState(0);

  const arSessions = [
    {
      id: '1',
      equipmentType: 'HVAC Troubleshooting',
      duration: '15:42',
      status: 'completed',
      success_rating: 5,
      steps_completed: 12,
      total_steps: 12
    },
    {
      id: '2',
      equipmentType: 'Electrical Panel Repair',
      duration: '08:33',
      status: 'in_progress',
      success_rating: null,
      steps_completed: 6,
      total_steps: 10
    },
    {
      id: '3',
      equipmentType: 'Plumbing Fixture Install',
      duration: '22:15',
      status: 'completed',
      success_rating: 4,
      steps_completed: 8,
      total_steps: 8
    }
  ];

  const arFeatures = [
    {
      title: '3D Equipment Overlay',
      description: 'Virtual equipment diagrams overlaid on real equipment',
      status: 'active'
    },
    {
      title: 'Step-by-Step Guidance',
      description: 'Interactive visual instructions floating in 3D space',
      status: 'active'
    },
    {
      title: 'Expert Remote Assistance',
      description: 'Live video call with senior technicians for guidance',
      status: 'available'
    },
    {
      title: 'Spatial Annotations',
      description: 'Add virtual notes and markers to physical locations',
      status: 'active'
    },
    {
      title: 'Session Recording',
      description: 'Record AR sessions for training and quality assurance',
      status: 'active'
    }
  ];

  const startARSession = () => {
    setArSessionActive(true);
    // Simulate AR session progress
    const interval = setInterval(() => {
      setSessionProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setArSessionActive(false);
          return 0;
        }
        return prev + 10;
      });
    }, 1000);
  };

  const requestExpertHelp = () => {
    setExpertConnected(true);
    // Simulate expert connection
    setTimeout(() => {
      setExpertConnected(false);
    }, 30000);
  };

  return (
    <div className="space-y-6">
      {/* AR Guidance Header */}
      <div className="text-center space-y-2">
        <h3 className="text-white text-lg font-semibold flex items-center justify-center gap-2">
          <Target className="h-5 w-5" />
          Augmented Reality Guidance
        </h3>
        <p className="text-white/70">Immersive AR troubleshooting with expert assistance</p>
      </div>

      {/* AR Session Control */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          {!arSessionActive ? (
            <div className="text-center space-y-4">
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                <Target className="h-16 w-16 text-white" />
              </div>
              <h4 className="text-white font-semibold">Start AR Guidance Session</h4>
              <p className="text-white/70">Point your device at equipment to begin AR-assisted troubleshooting</p>
              <Button 
                onClick={startARSession}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Play className="h-4 w-4 mr-2" />
                Start AR Session
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* AR Session Active */}
              <div className="text-center">
                <Badge className="border-green-400 text-green-400 mb-2">
                  AR Session Active
                </Badge>
                <h4 className="text-white font-semibold">HVAC Unit Diagnosis</h4>
                <p className="text-white/70">Follow the highlighted components and instructions</p>
              </div>

              {/* Session Progress */}
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/70">Progress</span>
                  <span className="text-white">{sessionProgress}%</span>
                </div>
                <Progress value={sessionProgress} className="h-2" />
              </div>

              {/* AR Controls */}
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  <Pause className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  <Square className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  <Maximize className="h-4 w-4" />
                </Button>
                <Button 
                  size="sm" 
                  onClick={requestExpertHelp}
                  className="bg-orange-600 hover:bg-orange-700 ml-auto"
                >
                  <Users className="h-4 w-4 mr-2" />
                  Get Expert Help
                </Button>
              </div>

              {/* Expert Connection Status */}
              {expertConnected && (
                <div className="p-3 bg-green-600/20 rounded-lg border border-green-400/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Video className="h-4 w-4 text-green-400" />
                    <span className="text-green-300 font-medium">Expert Connected</span>
                  </div>
                  <p className="text-green-200 text-sm">Senior Tech Sarah Johnson is now assisting you remotely</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* AR Features */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Eye className="h-5 w-5" />
            AR Capabilities
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {arFeatures.map((feature, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <div>
                <h4 className="text-white font-medium">{feature.title}</h4>
                <p className="text-white/70 text-sm">{feature.description}</p>
              </div>
              <Badge 
                variant="outline" 
                className={
                  feature.status === 'active' 
                    ? 'border-green-400 text-green-400' 
                    : 'border-blue-400 text-blue-400'
                }
              >
                {feature.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recent AR Sessions */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Share className="h-5 w-5" />
            Recent AR Sessions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {arSessions.map((session) => (
            <div key={session.id} className="p-3 bg-white/5 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-white font-medium">{session.equipmentType}</h4>
                <Badge 
                  variant="outline" 
                  className={
                    session.status === 'completed' 
                      ? 'border-green-400 text-green-400' 
                      : 'border-yellow-400 text-yellow-400'
                  }
                >
                  {session.status}
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-white/60">Duration</span>
                  <div className="text-white">{session.duration}</div>
                </div>
                <div>
                  <span className="text-white/60">Progress</span>
                  <div className="text-white">{session.steps_completed}/{session.total_steps} steps</div>
                </div>
                <div>
                  <span className="text-white/60">Rating</span>
                  <div className="text-white">
                    {session.success_rating ? `${session.success_rating}/5 ⭐` : 'N/A'}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* AR Analytics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">89%</div>
            <div className="text-white/60 text-sm">Success Rate</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">247</div>
            <div className="text-white/60 text-sm">Sessions</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">16.5m</div>
            <div className="text-white/60 text-sm">Avg Duration</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">4.7/5</div>
            <div className="text-white/60 text-sm">User Rating</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ARGuidanceInterface;