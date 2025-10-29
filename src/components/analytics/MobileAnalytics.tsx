import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Smartphone,
  Tablet,
  Monitor,
  Activity,
  AlertTriangle,
  TrendingUp,
  Users,
  MapPin,
  Clock,
  Wifi,
  Battery,
  Signal,
  Eye,
  Maximize2,
  Minimize2
} from 'lucide-react';

interface MobileDevice {
  id: string;
  deviceType: 'mobile' | 'tablet' | 'desktop';
  user: string;
  location: string;
  status: 'online' | 'offline' | 'idle';
  battery: number;
  signal: number;
  lastActive: string;
  currentView: string;
}

interface MobileMetrics {
  totalActiveDevices: number;
  mobileUsers: number;
  averageSessionTime: number;
  offlineCapability: number;
  syncSuccessRate: number;
}

const MobileAnalytics: React.FC = () => {
  const [viewMode, setViewMode] = useState<'overview' | 'devices' | 'performance'>('overview');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [mobileDevices] = useState<MobileDevice[]>([
    {
      id: '1',
      deviceType: 'mobile',
      user: 'Mike Johnson',
      location: 'Property A-123',
      status: 'online',
      battery: 85,
      signal: 92,
      lastActive: '2 min ago',
      currentView: 'Work Orders'
    },
    {
      id: '2',
      deviceType: 'tablet',
      user: 'Sarah Chen',
      location: 'Property B-456',
      status: 'online',
      battery: 67,
      signal: 78,
      lastActive: '5 min ago',
      currentView: 'Analytics Dashboard'
    },
    {
      id: '3',
      deviceType: 'mobile',
      user: 'Alex Rodriguez',
      location: 'Property C-789',
      status: 'idle',
      battery: 45,
      signal: 85,
      lastActive: '15 min ago',
      currentView: 'Maintenance Hub'
    },
    {
      id: '4',
      deviceType: 'mobile',
      user: 'Lisa Park',
      location: 'En route',
      status: 'online',
      battery: 92,
      signal: 95,
      lastActive: '1 min ago',
      currentView: 'Navigation'
    }
  ]);

  const [mobileMetrics] = useState<MobileMetrics>({
    totalActiveDevices: 24,
    mobileUsers: 18,
    averageSessionTime: 45,
    offlineCapability: 78,
    syncSuccessRate: 96
  });

  const getDeviceIcon = (deviceType: string) => {
    switch (deviceType) {
      case 'mobile': return <Smartphone className="h-4 w-4" />;
      case 'tablet': return <Tablet className="h-4 w-4" />;
      case 'desktop': return <Monitor className="h-4 w-4" />;
      default: return <Smartphone className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'offline': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'idle': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getBatteryColor = (battery: number) => {
    if (battery > 50) return 'text-green-400';
    if (battery > 20) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getSignalColor = (signal: number) => {
    if (signal > 80) return 'text-green-400';
    if (signal > 50) return 'text-yellow-400';
    return 'text-red-400';
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Mobile Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Devices</p>
                <p className="text-2xl font-bold text-foreground">{mobileMetrics.totalActiveDevices}</p>
              </div>
              <Activity className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Mobile Users</p>
                <p className="text-2xl font-bold text-foreground">{mobileMetrics.mobileUsers}</p>
              </div>
              <Users className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Session</p>
                <p className="text-2xl font-bold text-foreground">{mobileMetrics.averageSessionTime}m</p>
              </div>
              <Clock className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Offline Ready</p>
                <p className="text-2xl font-bold text-foreground">{mobileMetrics.offlineCapability}%</p>
              </div>
              <Wifi className="h-8 w-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-500/10 to-indigo-600/10 border-indigo-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Sync Success</p>
                <p className="text-2xl font-bold text-foreground">{mobileMetrics.syncSuccessRate}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-indigo-400" />
            </div>
            <Progress value={mobileMetrics.syncSuccessRate} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Mobile Usage Patterns */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Mobile Usage Patterns
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { feature: 'Work Order Creation', usage: 89, trend: '+12%' },
              { feature: 'Photo Documentation', usage: 76, trend: '+8%' },
              { feature: 'GPS Navigation', usage: 92, trend: '+15%' },
              { feature: 'Offline Data Entry', usage: 65, trend: '+22%' },
              { feature: 'Real-time Sync', usage: 83, trend: '+5%' }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-foreground">{item.feature}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">{item.usage}%</span>
                      <Badge variant="outline" className="text-xs text-green-400">
                        {item.trend}
                      </Badge>
                    </div>
                  </div>
                  <Progress value={item.usage} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderDevices = () => (
    <div className="space-y-4">
      {mobileDevices.map(device => (
        <Card key={device.id} className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`p-2 rounded-full ${getStatusColor(device.status)}`}>
                {getDeviceIcon(device.deviceType)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-foreground">{device.user}</h4>
                  <Badge className={getStatusColor(device.status)}>
                    {device.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {device.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    {device.currentView}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {device.lastActive}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Battery className={`h-4 w-4 ${getBatteryColor(device.battery)}`} />
                <span className="text-sm text-muted-foreground">{device.battery}%</span>
              </div>
              <div className="flex items-center gap-2">
                <Signal className={`h-4 w-4 ${getSignalColor(device.signal)}`} />
                <span className="text-sm text-muted-foreground">{device.signal}%</span>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  const renderPerformance = () => (
    <div className="space-y-6">
      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">2.3s</div>
              <p className="text-sm text-muted-foreground">Avg Load Time</p>
              <Badge variant="outline" className="text-xs text-green-400 mt-1">
                ↓ 15% vs last week
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">98.7%</div>
              <p className="text-sm text-muted-foreground">Uptime</p>
              <Badge variant="outline" className="text-xs text-blue-400 mt-1">
                ↑ 0.3% vs last week
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">4.8</div>
              <p className="text-sm text-muted-foreground">User Rating</p>
              <Badge variant="outline" className="text-xs text-purple-400 mt-1">
                ↑ 0.2 vs last month
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Issues */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Performance Issues
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { issue: 'Slow image loading on 3G networks', severity: 'medium', affected: '12%' },
              { issue: 'Offline sync conflicts', severity: 'low', affected: '3%' },
              { issue: 'Battery drain during GPS tracking', severity: 'high', affected: '8%' },
              { issue: 'Form validation delays', severity: 'low', affected: '5%' }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-accent/20 rounded">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    item.severity === 'high' ? 'bg-red-400' : 
                    item.severity === 'medium' ? 'bg-yellow-400' : 'bg-green-400'
                  }`} />
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.issue}</p>
                    <p className="text-xs text-muted-foreground">Affects {item.affected} of users</p>
                  </div>
                </div>
                <Badge variant={item.severity === 'high' ? 'destructive' : 'secondary'}>
                  {item.severity}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className={`space-y-6 ${isFullscreen ? 'fixed inset-0 bg-background z-50 p-6 overflow-auto' : ''}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Smartphone className="h-6 w-6 text-primary" />
            Mobile Analytics
          </h3>
          <p className="text-muted-foreground">Field team mobile application analytics and monitoring</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsFullscreen(!isFullscreen)}
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* View Mode Tabs */}
      <div className="flex gap-2 mb-6">
        <Button
          variant={viewMode === 'overview' ? 'default' : 'outline'}
          onClick={() => setViewMode('overview')}
        >
          Overview
        </Button>
        <Button
          variant={viewMode === 'devices' ? 'default' : 'outline'}
          onClick={() => setViewMode('devices')}
        >
          Active Devices
        </Button>
        <Button
          variant={viewMode === 'performance' ? 'default' : 'outline'}
          onClick={() => setViewMode('performance')}
        >
          Performance
        </Button>
      </div>

      {/* Content */}
      {viewMode === 'overview' && renderOverview()}
      {viewMode === 'devices' && renderDevices()}
      {viewMode === 'performance' && renderPerformance()}
    </div>
  );
};

export default MobileAnalytics;