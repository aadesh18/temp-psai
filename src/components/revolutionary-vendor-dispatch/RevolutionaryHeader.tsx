import React from 'react';
import { Card, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Sparkles, 
  Brain, 
  Video, 
  TrendingUp, 
  Globe, 
  Activity, 
  AlertTriangle 
} from 'lucide-react';

interface RevolutionaryHeaderProps {
  isLiveMode: boolean;
  onToggleLiveMode: () => void;
  onEmergencyDispatch: () => void;
}

const RevolutionaryHeader: React.FC<RevolutionaryHeaderProps> = ({
  isLiveMode,
  onToggleLiveMode,
  onEmergencyDispatch
}) => {
  return (
    <div className="relative overflow-hidden">
      <Card className="bg-gradient-to-r from-red-600 via-black to-red-900 border-red-500/30">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                <Sparkles className="h-10 w-10 text-blue-400 animate-pulse" />
                VendorShield Pro™
              </h1>
              <p className="text-red-200 text-xl mb-4">
                Revolutionary Vendor Dispatch & Field Management Platform
              </p>
              <div className="flex items-center gap-4">
                <Badge variant="outline" className="border-blue-400 text-blue-400">
                  <Brain className="h-3 w-3 mr-1" />
                  AI-First Operations
                </Badge>
                <Badge variant="outline" className="border-green-400 text-green-400">
                  <Video className="h-3 w-3 mr-1" />
                  Live Video Integration
                </Badge>
                <Badge variant="outline" className="border-yellow-400 text-yellow-400">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Predictive Prevention
                </Badge>
                <Badge variant="outline" className="border-purple-400 text-purple-400">
                  <Globe className="h-3 w-3 mr-1" />
                  Omnichannel Ready
                </Badge>
              </div>
            </div>
            <div className="flex gap-3">
              <Button 
                onClick={onToggleLiveMode}
                variant={isLiveMode ? "destructive" : "outline"}
                className="text-white"
              >
                <Activity className="h-4 w-4 mr-2" />
                {isLiveMode ? 'LIVE' : 'PAUSED'}
              </Button>
              <Button 
                onClick={onEmergencyDispatch}
                className="bg-red-600 hover:bg-red-700"
              >
                <AlertTriangle className="h-4 w-4 mr-2" />
                Emergency
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>
    </div>
  );
};

export default RevolutionaryHeader;