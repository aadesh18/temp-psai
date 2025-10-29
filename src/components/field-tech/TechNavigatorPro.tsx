
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Route, MapPin } from 'lucide-react';
import { Location } from './types';
import TechnicianView from './views/TechnicianView';
import ManagerView from './views/ManagerView';
import TenantView from './views/TenantView';

const TechNavigatorPro = () => {
  const [activeView, setActiveView] = useState<'technician' | 'manager' | 'tenant'>('technician');
  const [location, setLocation] = useState<Location | null>(null);
  const [isTracking, setIsTracking] = useState(false);

  // GPS tracking simulation
  useEffect(() => {
    if (navigator.geolocation && isTracking) {
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => console.error('GPS error:', error),
        { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
      );

      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, [isTracking]);

  return (
    <div className="space-y-6">
      {/* Platform Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-white flex items-center justify-center gap-3">
          <Route className="h-8 w-8" />
          TechNavigator Pro
        </h1>
        <p className="text-white/80">Revolutionary Field Operations Platform</p>
      </div>

      {/* View Selector */}
      <Tabs value={activeView} onValueChange={(value) => setActiveView(value as any)} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-white/10 backdrop-blur-sm">
          <TabsTrigger value="technician" className="data-[state=active]:bg-white data-[state=active]:text-black">
            Technician View
          </TabsTrigger>
          <TabsTrigger value="manager" className="data-[state=active]:bg-white data-[state=active]:text-black">
            Manager View
          </TabsTrigger>
          <TabsTrigger value="tenant" className="data-[state=active]:bg-white data-[state=active]:text-black">
            Tenant View
          </TabsTrigger>
        </TabsList>

        <div className="mt-6">
          <TabsContent value="technician" className="mt-0">
            <TechnicianView isTracking={isTracking} setIsTracking={setIsTracking} />
          </TabsContent>
          <TabsContent value="manager" className="mt-0">
            <ManagerView />
          </TabsContent>
          <TabsContent value="tenant" className="mt-0">
            <TenantView />
          </TabsContent>
        </div>
      </Tabs>

      {/* Location Status */}
      {location && (
        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-green-600" />
              <span className="text-sm text-green-800">
                GPS Active: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
              </span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TechNavigatorPro;
