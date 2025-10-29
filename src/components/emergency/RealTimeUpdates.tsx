
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Smartphone, 
  Monitor, 
  Tablet, 
  Clock, 
  MapPin,
  Users,
  Bell,
  Eye,
  Activity
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface RealTimeUpdatesProps {
  emergency: any;
}

const RealTimeUpdates: React.FC<RealTimeUpdatesProps> = ({ emergency }) => {
  const { toast } = useToast();
  const [updates] = useState([
    {
      id: 1,
      timestamp: new Date().toISOString(),
      type: 'status',
      message: 'Water extraction team has arrived on-site and begun operations',
      priority: 'high',
      source: 'AI Coordinator'
    },
    {
      id: 2,
      timestamp: new Date(Date.now() - 300000).toISOString(),
      type: 'vendor',
      message: 'Elite Restoration ETA updated: Arrived',
      priority: 'medium',
      source: 'Vendor Tracking'
    },
    {
      id: 3,
      timestamp: new Date(Date.now() - 600000).toISOString(),
      type: 'documentation',
      message: 'AI damage assessment completed - 47 photos processed and categorized',
      priority: 'medium',
      source: 'AI Documentation'
    }
  ]);

  const [deviceCompatibility] = useState({
    mobile: { responsive: true, offline: true, features: ['GPS', 'Camera', 'Push Notifications'] },
    tablet: { responsive: true, offline: true, features: ['Touch Interface', 'Split View', 'Document Review'] },
    desktop: { responsive: true, offline: false, features: ['Full Dashboard', 'Multi-Monitor', 'Advanced Controls'] },
    laptop: { responsive: true, offline: true, features: ['Portable Management', 'Full Features', 'Battery Optimized'] }
  });

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        toast({
          title: "Real-time Update",
          description: "New emergency status update received",
        });
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [toast]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDeviceIcon = (device: string) => {
    switch (device) {
      case 'mobile': return <Smartphone className="h-5 w-5" />;
      case 'tablet': return <Tablet className="h-5 w-5" />;
      case 'desktop': return <Monitor className="h-5 w-5" />;
      case 'laptop': return <Monitor className="h-5 w-5" />;
      default: return <Monitor className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Mobile-First Design Header */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-6 w-6 text-green-600" />
            Mobile-First Emergency Response Platform
          </CardTitle>
          <p className="text-green-700">
            Revolutionary mobile and desktop experience for emergency management anywhere, anytime
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {Object.entries(deviceCompatibility).map(([device, specs]) => (
              <Card key={device} className="border border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    {getDeviceIcon(device)}
                    <span className="font-semibold capitalize">{device}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge className={specs.responsive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                        {specs.responsive ? 'Responsive' : 'Limited'}
                      </Badge>
                      <Badge className={specs.offline ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}>
                        {specs.offline ? 'Offline Ready' : 'Online Only'}
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-600">
                      Features: {specs.features.join(', ')}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Real-time Updates Feed */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-blue-600" />
            Live Emergency Updates Stream
          </CardTitle>
          <p className="text-gray-600">
            Real-time updates accessible on all devices with offline synchronization
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {updates.map((update) => (
              <Card key={update.id} className="border-l-4 border-l-blue-500">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge className={getPriorityColor(update.priority)}>
                          {update.priority.toUpperCase()}
                        </Badge>
                        <span className="text-sm text-gray-600">{update.source}</span>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Clock className="h-3 w-3" />
                          {new Date(update.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                      <p className="text-gray-800">{update.message}</p>
                    </div>
                    <Button size="sm" variant="outline">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Mobile Features Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-purple-600" />
              Mobile Emergency Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">GPS-enabled emergency reporting</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm">Camera integration for damage documentation</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-sm">Voice-activated emergency activation</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-sm">Offline emergency plan access</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-sm">Push notifications for critical updates</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Monitor className="h-5 w-5 text-indigo-600" />
              Desktop Command Center
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm">Multi-property emergency oversight</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm">Advanced analytics and reporting</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-sm">Vendor coordination dashboard</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-sm">Insurance claims management</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-sm">Real-time communication hub</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Responsive Design Impact */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            Universal Access Impact
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-700">100%</div>
              <div className="text-sm text-gray-600">Device Compatibility</div>
              <div className="text-xs text-blue-600">Mobile, tablet, desktop, laptop</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-700">↑85%</div>
              <div className="text-sm text-gray-600">Response Speed</div>
              <div className="text-xs text-green-600">Mobile accessibility</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-700">24/7</div>
              <div className="text-sm text-gray-600">Availability</div>
              <div className="text-xs text-purple-600">Offline capability</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RealTimeUpdates;
