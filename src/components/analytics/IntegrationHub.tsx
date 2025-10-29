import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { 
  Plug, 
  Database,
  Webhook,
  Cloud,
  CheckCircle,
  AlertTriangle,
  Settings,
  Play,
  Pause,
  Wrench,
  Building,
  Users,
  FileText,
  Activity
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Integration {
  id: string;
  name: string;
  type: 'maintenance' | 'vendor' | 'property' | 'external' | 'api';
  status: 'connected' | 'disconnected' | 'error' | 'syncing';
  description: string;
  dataFlow: 'inbound' | 'outbound' | 'bidirectional';
  lastSync?: string;
  recordsProcessed?: number;
  enabled: boolean;
}

const IntegrationHub: React.FC = () => {
  const { toast } = useToast();
  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: '1',
      name: 'Maintenance Management System',
      type: 'maintenance',
      status: 'connected',
      description: 'Sync maintenance requests and work orders',
      dataFlow: 'bidirectional',
      lastSync: '2024-01-04T10:30:00Z',
      recordsProcessed: 1247,
      enabled: true
    },
    {
      id: '2',
      name: 'Vendor Portal Integration',
      type: 'vendor',
      status: 'connected',
      description: 'Real-time vendor performance data',
      dataFlow: 'inbound',
      lastSync: '2024-01-04T10:25:00Z',
      recordsProcessed: 356,
      enabled: true
    },
    {
      id: '3',
      name: 'Property Management Platform',
      type: 'property',
      status: 'syncing',
      description: 'Property data and tenant information',
      dataFlow: 'bidirectional',
      lastSync: '2024-01-04T10:15:00Z',
      recordsProcessed: 892,
      enabled: true
    },
    {
      id: '4',
      name: 'Insurance Claims API',
      type: 'external',
      status: 'error',
      description: 'Automated claims processing integration',
      dataFlow: 'outbound',
      recordsProcessed: 23,
      enabled: false
    },
    {
      id: '5',
      name: 'Financial Reporting System',
      type: 'api',
      status: 'disconnected',
      description: 'Cost analysis and budget tracking',
      dataFlow: 'inbound',
      enabled: false
    }
  ]);

  const [webhooks, setWebhooks] = useState([
    {
      id: '1',
      name: 'Pattern Detection Webhook',
      url: 'https://api.example.com/webhooks/patterns',
      events: ['pattern_detected', 'high_cost_alert'],
      status: 'active',
      lastTriggered: '2024-01-04T10:30:00Z'
    },
    {
      id: '2',
      name: 'Vendor Alert Webhook',
      url: 'https://api.example.com/webhooks/vendors',
      events: ['vendor_performance_drop', 'vendor_escalation'],
      status: 'active',
      lastTriggered: '2024-01-04T09:45:00Z'
    }
  ]);

  const toggleIntegration = (integrationId: string) => {
    setIntegrations(prev => prev.map(integration =>
      integration.id === integrationId 
        ? { ...integration, enabled: !integration.enabled }
        : integration
    ));
    
    toast({
      title: "Integration Updated",
      description: "Integration status has been changed successfully."
    });
  };

  const testIntegration = async (integrationId: string) => {
    toast({
      title: "Testing Integration",
      description: "Running connection test..."
    });

    // Simulate test
    setTimeout(() => {
      toast({
        title: "Test Complete",
        description: "Integration test completed successfully."
      });
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'syncing': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'error': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'disconnected': return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'maintenance': return <Wrench className="h-4 w-4" />;
      case 'vendor': return <Users className="h-4 w-4" />;
      case 'property': return <Building className="h-4 w-4" />;
      case 'external': return <Cloud className="h-4 w-4" />;
      case 'api': return <Database className="h-4 w-4" />;
      default: return <Plug className="h-4 w-4" />;
    }
  };

  const getDataFlowIcon = (flow: string) => {
    switch (flow) {
      case 'inbound': return '→';
      case 'outbound': return '←';
      case 'bidirectional': return '↔';
      default: return '?';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Plug className="h-6 w-6 text-primary" />
            Integration Hub
          </h3>
          <p className="text-muted-foreground">Connect external systems and automate data flows</p>
        </div>
        <Button>
          <Settings className="h-4 w-4 mr-2" />
          Add Integration
        </Button>
      </div>

      {/* Integration Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Connected</p>
                <p className="text-2xl font-bold text-foreground">
                  {integrations.filter(i => i.status === 'connected').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Syncing</p>
                <p className="text-2xl font-bold text-foreground">
                  {integrations.filter(i => i.status === 'syncing').length}
                </p>
              </div>
              <Activity className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-500/10 to-red-600/10 border-red-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Errors</p>
                <p className="text-2xl font-bold text-foreground">
                  {integrations.filter(i => i.status === 'error').length}
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Records</p>
                <p className="text-2xl font-bold text-foreground">
                  {integrations.reduce((sum, i) => sum + (i.recordsProcessed || 0), 0).toLocaleString()}
                </p>
              </div>
              <Database className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Integrations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Active Integrations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {integrations.map(integration => (
              <div key={integration.id} className="flex items-center justify-between p-4 bg-accent/20 rounded-lg border">
                <div className="flex items-center gap-4 flex-1">
                  <div className={`p-2 rounded-full ${getStatusColor(integration.status)}`}>
                    {getTypeIcon(integration.type)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-foreground">{integration.name}</h4>
                      <Badge className={getStatusColor(integration.status)}>
                        {integration.status}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {getDataFlowIcon(integration.dataFlow)} {integration.dataFlow}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{integration.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      {integration.lastSync && (
                        <span>Last sync: {new Date(integration.lastSync).toLocaleString()}</span>
                      )}
                      {integration.recordsProcessed && (
                        <span>Records: {integration.recordsProcessed.toLocaleString()}</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => testIntegration(integration.id)}
                  >
                    Test
                  </Button>
                  <Switch
                    checked={integration.enabled}
                    onCheckedChange={() => toggleIntegration(integration.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Webhooks */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Webhook className="h-5 w-5" />
            Webhooks & Event Handlers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {webhooks.map(webhook => (
              <div key={webhook.id} className="flex items-center justify-between p-4 bg-accent/20 rounded-lg border">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold text-foreground">{webhook.name}</h4>
                    <Badge variant={webhook.status === 'active' ? 'default' : 'secondary'}>
                      {webhook.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{webhook.url}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Events:</span>
                    {webhook.events.map((event, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {event}
                      </Badge>
                    ))}
                  </div>
                  {webhook.lastTriggered && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Last triggered: {new Date(webhook.lastTriggered).toLocaleString()}
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">Test</Button>
                  <Button size="sm" variant="outline">Edit</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default IntegrationHub;