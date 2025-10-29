import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Wifi, 
  WifiOff, 
  Database, 
  Upload, 
  Download, 
  RefreshCw,
  HardDrive,
  Cloud,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

interface OfflineSyncInterfaceProps {
  connectionStatus: 'online' | 'offline';
}

const OfflineSyncInterface: React.FC<OfflineSyncInterfaceProps> = ({ connectionStatus }) => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);

  const syncQueue = [
    {
      id: '1',
      type: 'photo_upload',
      description: 'Work order #12345 - HVAC before photo',
      size: '2.4 MB',
      status: 'pending',
      priority: 1
    },
    {
      id: '2',
      type: 'voice_note',
      description: 'Job notes for work order #12345',
      size: '1.1 MB',
      status: 'pending',
      priority: 1
    },
    {
      id: '3',
      type: 'data_sync',
      description: 'Completion data for work order #12344',
      size: '0.3 MB',
      status: 'synced',
      priority: 1
    },
    {
      id: '4',
      type: 'signature',
      description: 'Customer signature - work order #12343',
      size: '0.8 MB',
      status: 'synced',
      priority: 2
    }
  ];

  const offlineCapabilities = [
    {
      feature: 'Work Order Access',
      status: 'available',
      description: 'View and update work orders offline'
    },
    {
      feature: 'Photo Capture',
      status: 'available',
      description: 'Take and store photos locally'
    },
    {
      feature: 'Voice Notes',
      status: 'available',
      description: 'Record voice notes for later upload'
    },
    {
      feature: 'Digital Signatures',
      status: 'available',
      description: 'Collect signatures without internet'
    },
    {
      feature: 'GPS Tracking',
      status: 'limited',
      description: 'Basic location tracking available'
    },
    {
      feature: 'Real-time Chat',
      status: 'unavailable',
      description: 'Requires internet connection'
    }
  ];

  const storageStats = {
    totalCapacity: 2048, // MB
    usedSpace: 847,
    availableSpace: 1201,
    offlineData: 324,
    pendingSync: 89
  };

  const startSync = () => {
    setIsSyncing(true);
    setSyncProgress(0);
    
    const interval = setInterval(() => {
      setSyncProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSyncing(false);
          return 100;
        }
        return prev + 20;
      });
    }, 500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'border-green-400 text-green-400';
      case 'limited': return 'border-yellow-400 text-yellow-400';
      case 'unavailable': return 'border-red-400 text-red-400';
      case 'pending': return 'border-orange-400 text-orange-400';
      case 'synced': return 'border-green-400 text-green-400';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  const getSyncIcon = (type: string) => {
    switch (type) {
      case 'photo_upload': return Upload;
      case 'voice_note': return Upload;
      case 'data_sync': return RefreshCw;
      case 'signature': return Upload;
      default: return Database;
    }
  };

  return (
    <div className="space-y-6">
      {/* Offline Sync Header */}
      <div className="text-center space-y-2">
        <h3 className="text-white text-lg font-semibold flex items-center justify-center gap-2">
          {connectionStatus === 'online' ? <Wifi className="h-5 w-5" /> : <WifiOff className="h-5 w-5" />}
          Offline Sync & Data Management
        </h3>
        <p className="text-white/70">Work seamlessly offline with automatic sync when connected</p>
      </div>

      {/* Connection Status */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center ${
              connectionStatus === 'online' ? 'bg-green-600' : 'bg-red-600'
            }`}>
              {connectionStatus === 'online' ? 
                <Wifi className="h-10 w-10 text-white" /> : 
                <WifiOff className="h-10 w-10 text-white" />
              }
            </div>
            <div>
              <h4 className="text-white font-semibold">
                {connectionStatus === 'online' ? 'Connected' : 'Offline Mode'}
              </h4>
              <p className="text-white/70">
                {connectionStatus === 'online' 
                  ? 'All features available, ready to sync'
                  : 'Limited features available, data saved locally'
                }
              </p>
            </div>
            
            {connectionStatus === 'online' && (
              <Button 
                onClick={startSync}
                disabled={isSyncing}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isSyncing ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Syncing...
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4 mr-2" />
                    Sync Now
                  </>
                )}
              </Button>
            )}

            {isSyncing && (
              <div className="w-full">
                <Progress value={syncProgress} className="h-2" />
                <p className="text-white/70 text-sm mt-2">{syncProgress}% complete</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Storage Management */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <HardDrive className="h-5 w-5" />
            Local Storage
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-white/70">Used Storage</span>
              <span className="text-white">{storageStats.usedSpace} / {storageStats.totalCapacity} MB</span>
            </div>
            <Progress value={(storageStats.usedSpace / storageStats.totalCapacity) * 100} className="h-2" />
          </div>

          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-3 bg-white/5 rounded-lg">
              <div className="text-lg font-bold text-white">{storageStats.offlineData} MB</div>
              <div className="text-white/60 text-sm">Offline Data</div>
            </div>
            <div className="p-3 bg-white/5 rounded-lg">
              <div className="text-lg font-bold text-white">{storageStats.pendingSync} MB</div>
              <div className="text-white/60 text-sm">Pending Sync</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sync Queue */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Cloud className="h-5 w-5" />
            Sync Queue
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {syncQueue.map((item) => {
            const Icon = getSyncIcon(item.type);
            return (
              <div key={item.id} className="p-3 bg-white/5 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-blue-400" />
                    <span className="text-white font-medium">
                      {item.type.replace('_', ' ').toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-white/60 text-sm">{item.size}</span>
                    <Badge variant="outline" className={getStatusColor(item.status)}>
                      {item.status === 'synced' ? <CheckCircle className="h-3 w-3 mr-1" /> : null}
                      {item.status}
                    </Badge>
                  </div>
                </div>
                <p className="text-white/70 text-sm">{item.description}</p>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Offline Capabilities */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Database className="h-5 w-5" />
            Offline Capabilities
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {offlineCapabilities.map((capability, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
              <div>
                <h4 className="text-white font-medium">{capability.feature}</h4>
                <p className="text-white/70 text-sm">{capability.description}</p>
              </div>
              <Badge variant="outline" className={getStatusColor(capability.status)}>
                {capability.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Sync Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">234</div>
            <div className="text-white/60 text-sm">Items Synced</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">97%</div>
            <div className="text-white/60 text-sm">Success Rate</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">12s</div>
            <div className="text-white/60 text-sm">Avg Sync Time</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">1.2GB</div>
            <div className="text-white/60 text-sm">Available Space</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OfflineSyncInterface;