
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { MapPin } from 'lucide-react';

interface MapboxConfigurationProps {
  mapboxToken: string;
  onTokenChange: (token: string) => void;
}

const MapboxConfiguration: React.FC<MapboxConfigurationProps> = ({
  mapboxToken,
  onTokenChange
}) => {
  return (
    <Card className="bg-gray-900/95 border-red-500/30">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <MapPin className="h-5 w-5 text-red-500" />
          Mapbox Configuration Required
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-gray-300 mb-4">
            To display the live map, please enter your Mapbox public token:
          </p>
          <div className="space-y-2">
            <Input
              type="text"
              placeholder="pk.eyJ1IjoieW91cm5hbWUiLCJhIjoiY..."
              value={mapboxToken}
              onChange={(e) => onTokenChange(e.target.value)}
              className="bg-gray-800 border-gray-600 text-white"
            />
            <p className="text-xs text-gray-400">
              Get your free token at{' '}
              <a 
                href="https://mapbox.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300"
              >
                mapbox.com
              </a>
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MapboxConfiguration;
