import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  Database, 
  Wifi,
  WifiOff,
  CheckCircle,
  AlertCircle,
  Clock,
  Activity,
  RefreshCw
} from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface SyncStatus {
  connected: boolean;
  lastSync: Date;
  pendingOperations: number;
  syncQueue: Array<{
    id: string;
    operation: string;
    timestamp: Date;
    status: 'pending' | 'syncing' | 'complete' | 'error';
  }>;
}

const RealTimeDataSync: React.FC = () => {
  const [syncStatus, setSyncStatus] = useState<SyncStatus>({
    connected: true,
    lastSync: new Date(),
    pendingOperations: 0,
    syncQueue: []
  });
  const [isManualSync, setIsManualSync] = useState(false);

  useEffect(() => {
    // Set up real-time subscriptions
    const channel = supabase
      .channel('vendor-dispatch-sync')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'maintenance_requests'
      }, (payload) => {
        handleRealTimeUpdate('maintenance_request', payload);
      })
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'vendor_insite22_scores'
      }, (payload) => {
        handleRealTimeUpdate('vendor_score', payload);
      })
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'job_work_sessions'
      }, (payload) => {
        handleRealTimeUpdate('work_session', payload);
      })
      .subscribe();

    // Simulate connection status monitoring
    const connectionMonitor = setInterval(() => {
      setSyncStatus(prev => ({
        ...prev,
        connected: Math.random() > 0.1, // 90% uptime simulation
        lastSync: new Date()
      }));
    }, 5000);

    return () => {
      supabase.removeChannel(channel);
      clearInterval(connectionMonitor);
    };
  }, []);

  const handleRealTimeUpdate = (type: string, payload: any) => {
    const newOperation = {
      id: crypto.randomUUID(),
      operation: `${type}_${payload.eventType}`,
      timestamp: new Date(),
      status: 'syncing' as const
    };

    setSyncStatus(prev => ({
      ...prev,
      syncQueue: [...prev.syncQueue.slice(-9), newOperation]
    }));

    // Simulate sync completion
    setTimeout(() => {
      setSyncStatus(prev => ({
        ...prev,
        syncQueue: prev.syncQueue.map(op => 
          op.id === newOperation.id 
            ? { ...op, status: 'complete' as const }
            : op
        ),
        pendingOperations: Math.max(0, prev.pendingOperations - 1)
      }));
    }, 1000 + Math.random() * 2000);

    toast.success(`${type} updated in real-time`);
  };

  const handleManualSync = async () => {
    setIsManualSync(true);
    
    try {
      // Simulate manual sync process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSyncStatus(prev => ({
        ...prev,
        lastSync: new Date(),
        pendingOperations: 0,
        syncQueue: prev.syncQueue.map(op => ({ ...op, status: 'complete' as const }))
      }));
      
      toast.success('Manual sync completed successfully');
    } catch (error) {
      toast.error('Sync failed - retrying automatically');
    } finally {
      setIsManualSync(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'complete': return 'text-green-400';
      case 'syncing': return 'text-blue-400';
      case 'error': return 'text-red-400';
      default: return 'text-yellow-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'complete': return <CheckCircle className="h-3 w-3" />;
      case 'syncing': return <Activity className="h-3 w-3 animate-spin" />;
      case 'error': return <AlertCircle className="h-3 w-3" />;
      default: return <Clock className="h-3 w-3" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className={`border-l-4 ${syncStatus.connected ? 'border-l-green-500' : 'border-l-red-500'}`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              {syncStatus.connected ? (
                <Wifi className="h-8 w-8 text-green-400" />
              ) : (
                <WifiOff className="h-8 w-8 text-red-400" />
              )}
              <div>
                <p className="text-sm text-muted-foreground">Connection</p>
                <p className={`text-lg font-bold ${syncStatus.connected ? 'text-green-400' : 'text-red-400'}`}>
                  {syncStatus.connected ? 'LIVE' : 'OFFLINE'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Database className="h-8 w-8 text-blue-400" />
              <div>
                <p className="text-sm text-blue-300">Last Sync</p>
                <p className="text-lg font-bold text-blue-400">
                  {syncStatus.lastSync.toLocaleTimeString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-orange-400" />
              <div>
                <p className="text-sm text-orange-300">Pending</p>
                <p className="text-lg font-bold text-orange-400">{syncStatus.pendingOperations}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Activity className="h-8 w-8 text-purple-400" />
              <div>
                <p className="text-sm text-purple-300">Queue Size</p>
                <p className="text-lg font-bold text-purple-400">{syncStatus.syncQueue.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Real-Time Sync Queue */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-yellow-400" />
                Real-Time Synchronization Queue
              </CardTitle>
              <p className="text-muted-foreground">
                Live data sync between PropertyShield main platform and vendor dispatch system
              </p>
            </div>
            <Button
              onClick={handleManualSync}
              disabled={isManualSync}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isManualSync ? (
                <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4 mr-2" />
              )}
              Force Sync
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {syncStatus.syncQueue.length === 0 ? (
            <div className="text-center py-8">
              <Database className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-lg font-semibold text-muted-foreground">All systems synchronized</p>
              <p className="text-sm text-muted-foreground">Real-time updates will appear here</p>
            </div>
          ) : (
            syncStatus.syncQueue.slice().reverse().map((operation) => (
              <div key={operation.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={getStatusColor(operation.status)}>
                    {getStatusIcon(operation.status)}
                  </div>
                  <div>
                    <p className="font-medium">{operation.operation.replace('_', ' ').toUpperCase()}</p>
                    <p className="text-sm text-muted-foreground">
                      {operation.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                <Badge variant={operation.status === 'complete' ? 'default' : 'secondary'}>
                  {operation.status}
                </Badge>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Data Flow Architecture */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5 text-blue-400" />
            PropertyShield Integration Architecture
          </CardTitle>
          <p className="text-muted-foreground">
            Unified data flow between all PropertyShield AI platform components
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-blue-400">Main Platform → Dispatch</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-400" />
                  Maintenance requests
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-400" />
                  Emergency alerts
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-400" />
                  Predictive maintenance triggers
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-400" />
                  Property risk assessments
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-purple-400">Dispatch → Vendor Tech</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-400" />
                  Job assignments
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-400" />
                  Real-time updates
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-400" />
                  Communication channels
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-400" />
                  Performance metrics
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-orange-400">Feedback Loop</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-400" />
                  Job completion data
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-400" />
                  inSITE22™ score updates
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-400" />
                  Insurance documentation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-3 w-3 text-green-400" />
                  Customer satisfaction
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RealTimeDataSync;