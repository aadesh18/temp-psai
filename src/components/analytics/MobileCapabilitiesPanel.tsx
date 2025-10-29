import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Smartphone, 
  Camera,
  MapPin,
  Wifi,
  Battery,
  Download,
  Upload,
  Eye,
  CheckCircle,
  AlertTriangle,
  Clock,
  Settings,
  BarChart3,
  Zap
} from 'lucide-react';

const MobileCapabilitiesPanel: React.FC = () => {
  const [mobileUsers, setMobileUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock mobile capabilities data
    const mockUsers = [
      {
        id: '1',
        user_name: 'Mike Rodriguez',
        device_info: {
          model: 'iPhone 15 Pro',
          os: 'iOS 17.2',
          app_version: '3.2.1'
        },
        camera_capabilities: {
          resolution: '48MP',
          video_4k: true,
          night_mode: true,
          macro: true
        },
        ar_support: true,
        gps_accuracy_meters: 3.2,
        offline_sync_enabled: true,
        last_sync_at: new Date(Date.now() - 300000),
        performance_metrics: {
          app_load_time: 1.2,
          photo_upload_speed: 'fast',
          battery_efficiency: 92
        },
        feature_usage: {
          camera: 85,
          ar_features: 23,
          offline_mode: 67,
          voice_commands: 34
        },
        connection_status: 'online'
      },
      {
        id: '2',
        user_name: 'Sarah Chen',
        device_info: {
          model: 'Samsung Galaxy S24',
          os: 'Android 14',
          app_version: '3.2.1'
        },
        camera_capabilities: {
          resolution: '50MP',
          video_4k: true,
          night_mode: true,
          macro: false
        },
        ar_support: true,
        gps_accuracy_meters: 2.8,
        offline_sync_enabled: true,
        last_sync_at: new Date(Date.now() - 120000),
        performance_metrics: {
          app_load_time: 1.5,
          photo_upload_speed: 'medium',
          battery_efficiency: 88
        },
        feature_usage: {
          camera: 76,
          ar_features: 45,
          offline_mode: 89,
          voice_commands: 56
        },
        connection_status: 'online'
      },
      {
        id: '3',
        user_name: 'James Wilson',
        device_info: {
          model: 'iPhone 13',
          os: 'iOS 16.7',
          app_version: '3.1.8'
        },
        camera_capabilities: {
          resolution: '12MP',
          video_4k: true,
          night_mode: true,
          macro: false
        },
        ar_support: false,
        gps_accuracy_meters: 5.1,
        offline_sync_enabled: false,
        last_sync_at: new Date(Date.now() - 900000),
        performance_metrics: {
          app_load_time: 2.1,
          photo_upload_speed: 'slow',
          battery_efficiency: 76
        },
        feature_usage: {
          camera: 45,
          ar_features: 0,
          offline_mode: 12,
          voice_commands: 8
        },
        connection_status: 'poor'
      }
    ];

    setMobileUsers(mockUsers);
    setLoading(false);
  }, []);

  const getConnectionStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'border-green-400 text-green-400';
      case 'poor': return 'border-yellow-400 text-yellow-400';
      case 'offline': return 'border-red-400 text-red-400';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  const getPerformanceColor = (value: number, type: string) => {
    if (type === 'app_load_time') {
      if (value <= 1.5) return 'text-green-400';
      if (value <= 2.5) return 'text-yellow-400';
      return 'text-red-400';
    } else {
      if (value >= 90) return 'text-green-400';
      if (value >= 70) return 'text-yellow-400';
      return 'text-red-400';
    }
  };

  const getSpeedColor = (speed: string) => {
    switch (speed) {
      case 'fast': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'slow': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const summaryStats = {
    totalUsers: mobileUsers.length,
    onlineUsers: mobileUsers.filter(u => u.connection_status === 'online').length,
    arCapableDevices: mobileUsers.filter(u => u.ar_support).length,
    avgBatteryEfficiency: mobileUsers.reduce((sum, u) => sum + u.performance_metrics.battery_efficiency, 0) / mobileUsers.length
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-white/20 rounded w-1/4 mb-2"></div>
                <div className="h-6 bg-white/20 rounded w-1/2 mb-4"></div>
                <div className="h-4 bg-white/20 rounded w-3/4"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-orange-400" />
              <div>
                <p className="text-white/60 text-sm">Mobile Users</p>
                <p className="text-white font-semibold">{summaryStats.totalUsers}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Wifi className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Online</p>
                <p className="text-white font-semibold">{summaryStats.onlineUsers}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-cyan-400" />
              <div>
                <p className="text-white/60 text-sm">AR Capable</p>
                <p className="text-white font-semibold">{summaryStats.arCapableDevices}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Battery className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">Avg Battery Efficiency</p>
                <p className="text-white font-semibold">{Math.round(summaryStats.avgBatteryEfficiency)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mobile Users List */}
      <div className="flex justify-between items-center">
        <h3 className="text-white text-lg font-semibold">Mobile Capabilities</h3>
        <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
          <BarChart3 className="h-4 w-4 mr-2" />
          Analytics
        </Button>
      </div>

      <div className="space-y-4">
        {mobileUsers.map((user) => (
          <Card key={user.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{user.user_name}</h4>
                    <p className="text-white/70 text-sm">
                      {user.device_info.model} • {user.device_info.os}
                    </p>
                    <p className="text-white/60 text-xs">App v{user.device_info.app_version}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getConnectionStatusColor(user.connection_status)}>
                    {user.connection_status}
                  </Badge>
                  {user.ar_support && (
                    <Badge variant="outline" className="border-cyan-400 text-cyan-400">
                      AR Capable
                    </Badge>
                  )}
                </div>
              </div>

              {/* Device Capabilities */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Camera className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">Camera</span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <p className="text-white">{user.camera_capabilities.resolution}</p>
                    <p className="text-white/70">
                      4K: {user.camera_capabilities.video_4k ? '✓' : '✗'} | 
                      Night: {user.camera_capabilities.night_mode ? '✓' : '✗'}
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-green-400" />
                    <span className="text-white/80 text-sm">GPS</span>
                  </div>
                  <p className="text-white font-medium">±{user.gps_accuracy_meters}m</p>
                  <p className="text-white/60 text-xs">Accuracy</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Download className="h-4 w-4 text-purple-400" />
                    <span className="text-white/80 text-sm">Sync</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {user.offline_sync_enabled ? (
                      <CheckCircle className="h-3 w-3 text-green-400" />
                    ) : (
                      <AlertTriangle className="h-3 w-3 text-red-400" />
                    )}
                    <span className="text-white text-xs">
                      {user.offline_sync_enabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-orange-400" />
                    <span className="text-white/80 text-sm">Last Sync</span>
                  </div>
                  <p className="text-white font-medium text-xs">
                    {user.last_sync_at.toLocaleTimeString()}
                  </p>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="h-4 w-4 text-yellow-400" />
                    <span className="text-white/80 text-sm">Performance</span>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-white/60">Load Time:</span>
                      <span className={getPerformanceColor(user.performance_metrics.app_load_time, 'app_load_time')}>
                        {user.performance_metrics.app_load_time}s
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/60">Upload:</span>
                      <span className={getSpeedColor(user.performance_metrics.photo_upload_speed)}>
                        {user.performance_metrics.photo_upload_speed}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Battery className="h-4 w-4 text-green-400" />
                    <span className="text-white/80 text-sm">Battery Efficiency</span>
                  </div>
                  <p className={`font-medium text-lg ${getPerformanceColor(user.performance_metrics.battery_efficiency, 'battery')}`}>
                    {user.performance_metrics.battery_efficiency}%
                  </p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="h-4 w-4 text-purple-400" />
                    <span className="text-white/80 text-sm">Top Feature</span>
                  </div>
                  <p className="text-white font-medium text-sm">
                    Camera ({user.feature_usage.camera}%)
                  </p>
                </div>
              </div>

              {/* Feature Usage */}
              <div className="mb-4">
                <h5 className="text-white/80 font-medium mb-2">Feature Usage</h5>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {Object.entries(user.feature_usage).map(([feature, usage]) => (
                    <div key={feature} className="p-2 bg-white/5 rounded text-center">
                      <p className="text-white text-xs capitalize">{feature.replace('_', ' ')}</p>
                      <p className="text-white font-medium">{String(usage)}%</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                  <Settings className="h-4 w-4 mr-2" />
                  Optimize
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  View Metrics
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Update App
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MobileCapabilitiesPanel;