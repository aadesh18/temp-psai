import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Activity,
  Zap,
  Database,
  Server,
  Globe,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Clock,
  BarChart3,
  Cpu,
  HardDrive,
  Wifi,
  Users,
  Eye,
  RefreshCw,
  Settings
} from 'lucide-react';

interface PerformanceMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  status: 'good' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
  change: number;
  threshold: {
    warning: number;
    critical: number;
  };
}

interface SystemHealth {
  cpu: number;
  memory: number;
  disk: number;
  network: number;
  database: number;
  cache: number;
}

const PerformanceMonitoring: React.FC = () => {
  const [isLive, setIsLive] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const [performanceMetrics, setPerformanceMetrics] = useState<PerformanceMetric[]>([
    {
      id: '1',
      name: 'Response Time',
      value: 245,
      unit: 'ms',
      status: 'good',
      trend: 'down',
      change: -15,
      threshold: { warning: 500, critical: 1000 }
    },
    {
      id: '2',
      name: 'Throughput',
      value: 1247,
      unit: 'req/min',
      status: 'good',
      trend: 'up',
      change: 12,
      threshold: { warning: 500, critical: 200 }
    },
    {
      id: '3',
      name: 'Error Rate',
      value: 0.8,
      unit: '%',
      status: 'good',
      trend: 'stable',
      change: 0,
      threshold: { warning: 2, critical: 5 }
    },
    {
      id: '4',
      name: 'CPU Usage',
      value: 68,
      unit: '%',
      status: 'warning',
      trend: 'up',
      change: 8,
      threshold: { warning: 70, critical: 90 }
    },
    {
      id: '5',
      name: 'Memory Usage',
      value: 45,
      unit: '%',
      status: 'good',
      trend: 'stable',
      change: 2,
      threshold: { warning: 80, critical: 95 }
    },
    {
      id: '6',
      name: 'Database Queries',
      value: 892,
      unit: 'q/min',
      status: 'good',
      trend: 'up',
      change: 5,
      threshold: { warning: 1000, critical: 1500 }
    }
  ]);

  const [systemHealth, setSystemHealth] = useState<SystemHealth>({
    cpu: 68,
    memory: 45,
    disk: 32,
    network: 78,
    database: 91,
    cache: 89
  });

  const [alerts] = useState([
    {
      id: '1',
      type: 'warning',
      message: 'CPU usage approaching threshold',
      timestamp: '2 minutes ago',
      component: 'Application Server'
    },
    {
      id: '2',
      type: 'info',
      message: 'Database connection pool optimized',
      timestamp: '15 minutes ago',
      component: 'Database'
    },
    {
      id: '3',
      type: 'success',
      message: 'Response time improved by 15%',
      timestamp: '1 hour ago',
      component: 'API Gateway'
    }
  ]);

  // Simulate real-time updates
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setPerformanceMetrics(prev => prev.map(metric => ({
        ...metric,
        value: metric.value + (Math.random() - 0.5) * 10,
        trend: Math.random() > 0.5 ? 'up' : 'down'
      })));

      setSystemHealth(prev => ({
        cpu: Math.max(0, Math.min(100, prev.cpu + (Math.random() - 0.5) * 5)),
        memory: Math.max(0, Math.min(100, prev.memory + (Math.random() - 0.5) * 3)),
        disk: Math.max(0, Math.min(100, prev.disk + (Math.random() - 0.5) * 2)),
        network: Math.max(0, Math.min(100, prev.network + (Math.random() - 0.5) * 4)),
        database: Math.max(0, Math.min(100, prev.database + (Math.random() - 0.5) * 2)),
        cache: Math.max(0, Math.min(100, prev.cache + (Math.random() - 0.5) * 3))
      }));

      setLastUpdate(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, [isLive]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'warning': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'critical': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good': return <CheckCircle className="h-4 w-4" />;
      case 'warning': return <AlertTriangle className="h-4 w-4" />;
      case 'critical': return <AlertTriangle className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-4 w-4 text-green-400" />;
      case 'down': return <TrendingDown className="h-4 w-4 text-red-400" />;
      case 'stable': return <Activity className="h-4 w-4 text-blue-400" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const getHealthColor = (value: number) => {
    if (value >= 90) return 'text-red-400';
    if (value >= 70) return 'text-yellow-400';
    return 'text-green-400';
  };

  const getHealthStatus = (value: number) => {
    if (value >= 90) return 'Critical';
    if (value >= 70) return 'Warning';
    return 'Good';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Activity className="h-6 w-6 text-primary" />
            Performance Monitoring
          </h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>System performance and health monitoring</span>
            <div className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${isLive ? 'bg-green-400' : 'bg-red-400'}`} />
              <span>{isLive ? 'Live' : 'Paused'}</span>
            </div>
            <span>Last update: {lastUpdate.toLocaleTimeString()}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsLive(!isLive)}
          >
            {isLive ? <RefreshCw className="h-4 w-4 mr-2" /> : <RefreshCw className="h-4 w-4 mr-2" />}
            {isLive ? 'Pause' : 'Resume'}
          </Button>
          <Button size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Configure
          </Button>
        </div>
      </div>

      {/* Key Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {performanceMetrics.map(metric => (
          <Card key={metric.id} className={`border-l-4 ${
            metric.status === 'good' ? 'border-l-green-500' :
            metric.status === 'warning' ? 'border-l-yellow-500' : 'border-l-red-500'
          }`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-foreground">{metric.name}</h4>
                <Badge className={getStatusColor(metric.status)}>
                  {getStatusIcon(metric.status)}
                  {metric.status}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between mb-2">
                <div className="text-2xl font-bold text-foreground">
                  {metric.value.toFixed(metric.unit === '%' ? 1 : 0)}
                  <span className="text-sm text-muted-foreground ml-1">{metric.unit}</span>
                </div>
                <div className="flex items-center gap-1">
                  {getTrendIcon(metric.trend)}
                  <span className={`text-sm ${
                    metric.change > 0 ? 'text-green-400' : 
                    metric.change < 0 ? 'text-red-400' : 'text-blue-400'
                  }`}>
                    {metric.change > 0 ? '+' : ''}{metric.change}%
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Warning: {metric.threshold.warning}{metric.unit}</span>
                  <span>Critical: {metric.threshold.critical}{metric.unit}</span>
                </div>
                <Progress 
                  value={Math.min(100, (metric.value / metric.threshold.critical) * 100)} 
                  className="h-2"
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* System Health Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="h-5 w-5" />
            System Health Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {Object.entries(systemHealth).map(([component, value]) => (
              <div key={component} className="text-center">
                <div className="flex items-center justify-center mb-2">
                  {component === 'cpu' && <Cpu className="h-6 w-6 text-blue-400" />}
                  {component === 'memory' && <HardDrive className="h-6 w-6 text-green-400" />}
                  {component === 'disk' && <HardDrive className="h-6 w-6 text-purple-400" />}
                  {component === 'network' && <Wifi className="h-6 w-6 text-orange-400" />}
                  {component === 'database' && <Database className="h-6 w-6 text-red-400" />}
                  {component === 'cache' && <Zap className="h-6 w-6 text-yellow-400" />}
                </div>
                <div className={`text-2xl font-bold ${getHealthColor(value)}`}>
                  {Math.round(value)}%
                </div>
                <div className="text-sm text-muted-foreground capitalize mb-2">
                  {component}
                </div>
                <Badge variant="outline" className={`text-xs ${getHealthColor(value)}`}>
                  {getHealthStatus(value)}
                </Badge>
                <Progress value={value} className="mt-2 h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Recent Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alerts.map(alert => (
              <div key={alert.id} className="flex items-center justify-between p-3 bg-accent/20 rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    alert.type === 'success' ? 'bg-green-400' :
                    alert.type === 'warning' ? 'bg-yellow-400' :
                    alert.type === 'info' ? 'bg-blue-400' : 'bg-red-400'
                  }`} />
                  <div>
                    <p className="text-sm font-medium text-foreground">{alert.message}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{alert.component}</span>
                      <span>•</span>
                      <span>{alert.timestamp}</span>
                    </div>
                  </div>
                </div>
                <Button size="sm" variant="ghost">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Trends */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Response Time Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-muted-foreground">
              Response time chart visualization would be here
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Throughput Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-muted-foreground">
              Throughput analysis chart would be here
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PerformanceMonitoring;