
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  AlertTriangle, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  TrendingDown,
  MessageSquare
} from 'lucide-react';

interface AlertsPanelProps {
  selectedVendorId?: string;
  selectedPropertyId?: string;
}

const AlertsPanel: React.FC<AlertsPanelProps> = ({
  selectedVendorId,
  selectedPropertyId
}) => {
  const [filter, setFilter] = useState<'all' | 'active' | 'acknowledged'>('all');

  const alerts = [
    {
      id: '1',
      vendor: 'FireGuard Systems',
      metric: 'Customer Satisfaction',
      type: 'threshold_breach',
      severity: 'high',
      message: 'Customer satisfaction dropped below 8.0 threshold',
      currentValue: 7.8,
      threshold: 8.0,
      isActive: true,
      createdAt: '2024-01-15T10:30:00Z',
      acknowledgedAt: undefined
    },
    {
      id: '2',
      vendor: 'Rapid HVAC Solutions',
      metric: 'Response Time',
      type: 'trend_deviation',
      severity: 'medium',
      message: 'Response time showing consistent upward trend',
      currentValue: 45,
      threshold: 40,
      isActive: true,
      createdAt: '2024-01-14T14:20:00Z',
      acknowledgedAt: undefined
    },
    {
      id: '3',
      vendor: 'Elite Restoration',
      metric: 'Cost Efficiency',
      type: 'feedback_concern',
      severity: 'low',
      message: 'Multiple feedback mentions regarding pricing transparency',
      currentValue: 8.7,
      threshold: 9.0,
      isActive: false,
      createdAt: '2024-01-12T09:15:00Z',
      acknowledgedAt: '2024-01-13T11:00:00Z'
    }
  ];

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <AlertTriangle className="h-4 w-4" />;
      case 'medium': return <AlertCircle className="h-4 w-4" />;
      case 'low': return <Clock className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'threshold_breach': return <TrendingDown className="h-4 w-4" />;
      case 'trend_deviation': return <AlertTriangle className="h-4 w-4" />;
      case 'feedback_concern': return <MessageSquare className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'active') return alert.isActive;
    if (filter === 'acknowledged') return !alert.isActive;
    return true;
  });

  const handleAcknowledge = (alertId: string) => {
    console.log(`Acknowledging alert ${alertId}`);
    // Implementation for acknowledging alert
  };

  const activeCritical = alerts.filter(a => a.isActive && a.severity === 'high').length;
  const activeWarnings = alerts.filter(a => a.isActive && a.severity === 'medium').length;
  const totalActive = alerts.filter(a => a.isActive).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{activeCritical}</div>
            <p className="text-xs text-muted-foreground">Requires immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Warnings</CardTitle>
            <AlertCircle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{activeWarnings}</div>
            <p className="text-xs text-muted-foreground">Monitor closely</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Active</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalActive}</div>
            <p className="text-xs text-muted-foreground">Unacknowledged alerts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Resolved Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">5</div>
            <p className="text-xs text-muted-foreground">Actions completed</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Performance Alerts</CardTitle>
            <div className="flex gap-2">
              <Button 
                variant={filter === 'all' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setFilter('all')}
              >
                All
              </Button>
              <Button 
                variant={filter === 'active' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setFilter('active')}
              >
                Active
              </Button>
              <Button 
                variant={filter === 'acknowledged' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setFilter('acknowledged')}
              >
                Acknowledged
              </Button>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Real-time alerts based on performance thresholds and trend analysis
          </p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredAlerts.map((alert) => (
              <div key={alert.id} className={`border rounded-lg p-4 ${getSeverityColor(alert.severity)}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center gap-2 mt-1">
                      {getSeverityIcon(alert.severity)}
                      {getTypeIcon(alert.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{alert.vendor}</h4>
                        <Badge variant="outline" className="text-xs">
                          {alert.metric}
                        </Badge>
                      </div>
                      <p className="text-sm mb-2">{alert.message}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Current: {alert.currentValue}</span>
                        <span>Threshold: {alert.threshold}</span>
                        <span>{new Date(alert.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getSeverityColor(alert.severity)}>
                      {alert.severity}
                    </Badge>
                    {alert.isActive ? (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleAcknowledge(alert.id)}
                      >
                        Acknowledge
                      </Button>
                    ) : (
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        Resolved
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AlertsPanel;
