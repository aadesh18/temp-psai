import React from 'react';
import { Property } from '@/types/property';
import WeatherMapLayer from '@/components/weather/WeatherMapLayer';
import ClimateRiskDigitalTwin from '@/components/weather/ClimateRiskDigitalTwin';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Cloud, 
  BarChart3, 
  MapPin,
  Thermometer
} from 'lucide-react';

interface WeatherTabProps {
  property: Property;
}

const WeatherTab: React.FC<WeatherTabProps> = ({ property }) => {
  // Mock coordinates based on property ID for demo - in real app this would come from property data
  const getCoordinatesFromPropertyId = (id: string) => {
    // Simple hash to generate consistent coordinates for demo
    const hash = id.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    
    // Generate coordinates within US bounds
    const lat = 25 + (Math.abs(hash) % 20); // 25-45 latitude
    const lng = -125 + (Math.abs(hash >> 8) % 50); // -125 to -75 longitude
    
    return { lat, lng };
  };
  
  const { lat: latitude, lng: longitude } = getCoordinatesFromPropertyId(property.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-500/20 rounded-lg">
          <Cloud className="h-6 w-6 text-blue-400" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white">Weather & Climate Risk</h2>
          <p className="text-white/70">
            Real-time weather monitoring and climate risk assessment for {property.name}
          </p>
        </div>
      </div>

      <Tabs defaultValue="current-weather" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-white/5 border border-white/20 rounded-lg h-auto p-1">
          <TabsTrigger 
            value="current-weather" 
            className="flex items-center gap-2 py-3 px-4 rounded-md data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
          >
            <Thermometer className="h-4 w-4" />
            <span className="hidden sm:inline">Current Weather</span>
            <span className="inline sm:hidden">Weather</span>
          </TabsTrigger>
          <TabsTrigger 
            value="climate-risk" 
            className="flex items-center gap-2 py-3 px-4 rounded-md data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
          >
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">Climate Risk</span>
            <span className="inline sm:hidden">Risk</span>
          </TabsTrigger>
          <TabsTrigger 
            value="location-info" 
            className="flex items-center gap-2 py-3 px-4 rounded-md data-[state=active]:bg-white/10 data-[state=active]:text-white text-white/70 hover:text-white hover:bg-white/5 transition-all duration-200"
          >
            <MapPin className="h-4 w-4" />
            <span className="hidden sm:inline">Location Info</span>
            <span className="inline sm:hidden">Info</span>
          </TabsTrigger>
        </TabsList>
        
        <div className="mt-6">
          <TabsContent value="current-weather" className="mt-0">
            <WeatherMapLayer
              latitude={latitude}
              longitude={longitude}
              propertyId={property.id}
              onWeatherUpdate={(data) => {
                console.log('Weather updated:', data);
              }}
              onAlertsUpdate={(alerts) => {
                console.log('Alerts updated:', alerts);
              }}
            />
          </TabsContent>
          
          <TabsContent value="climate-risk" className="mt-0">
            <ClimateRiskDigitalTwin
              propertyId={property.id}
              latitude={latitude}
              longitude={longitude}
              propertyName={property.name}
            />
          </TabsContent>
          
          <TabsContent value="location-info" className="mt-0">
            <div className="space-y-4">
              <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-blue-400" />
                  Property Location Details
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-white/70">Address</label>
                      <p className="text-white font-medium">{property.address}</p>
                    </div>
                    
                    <div>
                      <label className="text-sm text-white/70">Coordinates</label>
                      <p className="text-white font-medium">
                        {latitude.toFixed(6)}, {longitude.toFixed(6)}
                      </p>
                    </div>
                    
                    <div>
                      <label className="text-sm text-white/70">Property Type</label>
                      <p className="text-white font-medium capitalize">{property.type}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-white/70">Units</label>
                      <p className="text-white font-medium">{property.units || 'N/A'}</p>
                    </div>
                    
                    <div>
                      <label className="text-sm text-white/70">Status</label>
                      <p className="text-white font-medium capitalize">{property.status}</p>
                    </div>
                    
                    <div>
                      <label className="text-sm text-white/70">Created</label>
                      <p className="text-white font-medium">{new Date(property.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-lg p-6">
                <h4 className="text-md font-semibold text-white mb-3">Climate Zone Information</h4>
                <div className="text-sm text-white/70">
                  <p>
                    This property is located in a {latitude > 40 ? 'temperate' : latitude > 25 ? 'subtropical' : 'tropical'} climate zone.
                    Weather patterns and climate risks are automatically monitored based on location.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default WeatherTab;