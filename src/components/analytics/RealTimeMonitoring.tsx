import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Activity, 
  Wifi,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  Eye,
  RefreshCw,
  Zap
} from 'lucide-react';

interface MonitoringAlert {
  id: string;
  type: 'pattern' | 'vendor' | 'cost' | 'system';
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  status: 'new' | 'acknowledged' | 'resolved';
  property?: string;
}

interface SystemHealth {
  patternDetection: number;
  vendorMonitoring: number;
  costAnalysis: number;
  dataProcessing: number;
  alertSystem: number;
}

const RealTimeMonitoring: React.FC = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [alerts, setAlerts] = useState<MonitoringAlert[]>([
    {
      id: '1',
      type: 'pattern',
      message: 'New high-cost pattern detected in Property A-123',
      severity: 'high',
      timestamp: '2024-01-04T10:35:00Z',
      status: 'new',
      property: 'A-123'
    },
    {
      id: '2',
      type: 'vendor',
      message: 'Vendor response time degraded by 40%',
      severity: 'medium',
      timestamp: '2024-01-04T10:30:00Z',
      status: 'acknowledged'
    },
    {
      id: '3',
      type: 'cost',
      message: 'Monthly cost threshold exceeded',
      severity: 'critical',
      timestamp: '2024-01-04T10:25:00Z',
      status: 'new'
    },
    {
      id: '4',
      type: 'system',
      message: 'Pattern detection processing completed',
      severity: 'low',
      timestamp: '2024-01-04T10:20:00Z',
      status: 'resolved'
    }
  ]);

  const [systemHealth, setSystemHealth] = useState<SystemHealth>({
    patternDetection: 98,
    vendorMonitoring: 95,
    costAnalysis: 92,
    dataProcessing: 87,
    alertSystem: 99
  });

  const [liveStats, setLiveStats] = useState({
    patternsDetected: 247,
    alertsTriggered: 23,
    vendorsMonitored: 45,
    propertiesTracked: 156,
    costAnalyzed: 892450
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate new alerts occasionally
      if (Math.random() < 0.1) {
        const newAlert: MonitoringAlert = {
          id: Date.now().toString(),
          type: ['pattern', 'vendor', 'cost', 'system'][Math.floor(Math.random() * 4)] as any,
          message: 'New real-time alert detected',
          severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as any,
          timestamp: new Date().toISOString(),
          status: 'new'
        };
        setAlerts(prev => [newAlert, ...prev.slice(0, 9)]);
      }

      // Update live stats
      setLiveStats(prev => ({
        ...prev,
        patternsDetected: prev.patternsDetected + Math.floor(Math.random() * 3),
        alertsTriggered: prev.alertsTriggered + (Math.random() < 0.3 ? 1 : 0)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'high': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'medium': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'low': return 'bg-green-500/10 text-green-400 border-green-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pattern': return <TrendingUp className="h-4 w-4" />;
      case 'vendor': return <Eye className="h-4 w-4" />;
      case 'cost': return <AlertCircle className="h-4 w-4" />;
      case 'system': return <Zap className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const acknowledgeAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert =>
      alert.id === alertId ? { ...alert, status: 'acknowledged' } : alert
    ));
  };

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`} />
          <span className="text-sm font-medium text-foreground">
            {isConnected ? 'Real-time Connected' : 'Connection Lost'}
          </span>
          <Wifi className={`h-4 w-4 ${isConnected ? 'text-green-400' : 'text-red-400'}`} />
        </div>
        <Button variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Patterns Detected</p>
                <p className="text-2xl font-bold text-foreground">{liveStats.patternsDetected}</p>
              </div>
              <Activity className="h-8 w-8 text-blue-400" />
            </div>
            <div className="flex items-center gap-1 mt-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs text-muted-foreground">Live</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500/10 to-red-600/10 border-red-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Alerts Triggered</p>
                <p className="text-2xl font-bold text-foreground">{liveStats.alertsTriggered}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Vendors Monitored</p>
                <p className="text-2xl font-bold text-foreground">{liveStats.vendorsMonitored}</p>
              </div>
              <Eye className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Properties Tracked</p>
                <p className="text-2xl font-bold text-foreground">{liveStats.propertiesTracked}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border-yellow-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Cost Analyzed</p>
                <p className="text-2xl font-bold text-foreground">${(liveStats.costAnalyzed / 1000).toFixed(0)}K</p>
              </div>
              <Zap className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Health */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            System Health Monitor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {Object.entries(systemHealth).map(([system, health]) => (
              <div key={system} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground capitalize">
                    {system.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <span className="text-sm text-muted-foreground">{health}%</span>
                </div>
                <Progress value={health} className="h-2" />
                <div className={`text-xs ${health >= 95 ? 'text-green-400' : health >= 80 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {health >= 95 ? 'Excellent' : health >= 80 ? 'Good' : 'Needs Attention'}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Real-time Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Live Alert Stream
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {alerts.map(alert => (
              <div key={alert.id} className="flex items-center justify-between p-3 bg-accent/20 rounded-lg border">
                <div className="flex items-center gap-3 flex-1">
                  <div className={`p-2 rounded-full ${getSeverityColor(alert.severity)}`}>
                    {getTypeIcon(alert.type)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-foreground">{alert.message}</p>
                      {alert.property && (
                        <Badge variant="outline" className="text-xs">
                          {alert.property}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{new Date(alert.timestamp).toLocaleString()}</span>
                      <Badge variant="secondary" className="text-xs">
                        {alert.type}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge className={getSeverityColor(alert.severity)}>
                    {alert.severity}
                  </Badge>
                  {alert.status === 'new' && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => acknowledgeAlert(alert.id)}
                    >
                      Acknowledge
                    </Button>
                  )}
                  {alert.status === 'acknowledged' && (
                    <Badge variant="secondary">Acknowledged</Badge>
                  )}
                  {alert.status === 'resolved' && (
                    <Badge variant="default" className="bg-green-500/10 text-green-400">
                      Resolved
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RealTimeMonitoring;