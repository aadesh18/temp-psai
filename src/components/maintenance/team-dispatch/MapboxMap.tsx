
import React from 'react';
import { MaintenanceTeamMember } from '@/types/maintenanceTeam';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Loader2, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import MapLegend from './MapLegend';
import { useMapboxMap } from './hooks/useMapboxMap';
import { useMapboxToken } from './hooks/useMapboxToken';

// Import Mapbox CSS
import 'mapbox-gl/dist/mapbox-gl.css';

interface MapboxMapProps {
  teamMembers: MaintenanceTeamMember[];
  selectedMember: MaintenanceTeamMember | null;
  onMemberSelect: (member: MaintenanceTeamMember | null) => void;
}

const MapboxMap: React.FC<MapboxMapProps> = ({ 
  teamMembers, 
  selectedMember, 
  onMemberSelect 
}) => {
  const { token, loading, error } = useMapboxToken();
  
  const { mapContainer, isTokenValid } = useMapboxMap({
    teamMembers,
    selectedMember,
    onMemberSelect,
    mapboxToken: token
  });

  if (loading) {
    return (
      <Card className="bg-gray-900/95 border-red-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <MapPin className="h-5 w-5 text-red-500" />
            Loading Map Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-center h-96">
          <div className="flex items-center gap-2 text-gray-300">
            <Loader2 className="h-6 w-6 animate-spin" />
            Loading Mapbox configuration...
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error || !isTokenValid) {
    return (
      <Card className="bg-gray-900/95 border-red-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <MapPin className="h-5 w-5 text-red-500" />
            Map Configuration Error
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Failed to load map configuration
            </AlertDescription>
          </Alert>
          
          <div className="text-center py-4">
            <p className="text-red-400 mb-2">Unable to initialize Mapbox</p>
            <p className="text-gray-400 text-sm mb-4">
              {error || 'Invalid Mapbox token'}
            </p>
            
            <div className="text-xs text-gray-500 space-y-1">
              <p>Troubleshooting steps:</p>
              <p>1. Verify MAPBOX_PUBLIC_TOKEN is set in Supabase secrets</p>
              <p>2. Ensure token starts with 'pk.' (public token)</p>
              <p>3. Check browser console for detailed error messages</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gray-900/95 border-red-500/30">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <MapPin className="h-5 w-5 text-red-500" />
          Live Team Locations
          <span className="text-sm text-gray-400">({teamMembers.length} members)</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div 
          ref={mapContainer} 
          className="w-full h-96 rounded-lg overflow-hidden"
          style={{ minHeight: '400px' }}
        />
        
        <MapLegend />
      </CardContent>
    </Card>
  );
};

export default MapboxMap;
