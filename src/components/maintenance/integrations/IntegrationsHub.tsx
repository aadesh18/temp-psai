
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { 
  Plug, 
  Cloud, 
  Smartphone, 
  Database, 
  Webhook,
  Settings,
  CheckCircle2,
  AlertTriangle,
  Zap,
  ExternalLink,
  Key,
  Shield
} from 'lucide-react';

interface Integration {
  id: string;
  name: string;
  description: string;
  category: 'communication' | 'iot' | 'accounting' | 'crm' | 'api' | 'notification';
  status: 'connected' | 'disconnected' | 'error' | 'pending';
  isEnabled: boolean;
  config: {
    apiKey?: string;
    webhook?: string;
    settings?: Record<string, any>;
  };
  lastSync?: string;
  syncCount: number;
  features: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const IntegrationsHub: React.FC = () => {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);

  useEffect(() => {
    fetchIntegrations();
  }, []);

  const fetchIntegrations = async () => {
    // Simulate API call
    const mockIntegrations: Integration[] = [
      {
        id: '1',
        name: 'Slack',
        description: 'Real-time notifications and team communication',
        category: 'communication',
        status: 'connected',
        isEnabled: true,
        config: {
          webhook: 'https://hooks.slack.com/services/...',
          settings: { channel: '#maintenance', notifications: true }
        },
        lastSync: '2024-03-20T15:30:00Z',
        syncCount: 156,
        features: ['Real-time alerts', 'Work order updates', 'Team notifications'],
        icon: Cloud
      },
      {
        id: '2',
        name: 'Twilio SMS',
        description: 'SMS notifications for urgent maintenance issues',
        category: 'notification',
        status: 'connected',
        isEnabled: true,
        config: {
          apiKey: 'sk_...****',
          settings: { fromNumber: '+1234567890', emergencyOnly: false }
        },
        lastSync: '2024-03-20T16:15:00Z',
        syncCount: 89,
        features: ['Emergency alerts', 'Status updates', 'Appointment reminders'],
        icon: Smartphone
      },
      {
        id: '3',
        name: 'IoT Sensors',
        description: 'Real-time equipment monitoring and predictive maintenance',
        category: 'iot',
        status: 'connected',
        isEnabled: true,
        config: {
          settings: { 
            sensors: ['temperature', 'vibration', 'pressure'],
            alertThreshold: 85,
            dataInterval: '5m'
          }
        },
        lastSync: '2024-03-20T16:45:00Z',
        syncCount: 2847,
        features: ['Equipment monitoring', 'Predictive alerts', 'Data analytics'],
        icon: Database
      },
      {
        id: '4',
        name: 'QuickBooks',
        description: 'Sync maintenance costs and vendor payments',
        category: 'accounting',
        status: 'disconnected',
        isEnabled: false,
        config: {},
        syncCount: 0,
        features: ['Cost tracking', 'Vendor invoicing', 'Financial reporting'],
        icon: Database
      },
      {
        id: '5',
        name: 'Zapier',
        description: 'Connect to 5000+ apps with automated workflows',
        category: 'api',
        status: 'pending',
        isEnabled: true,
        config: {
          webhook: 'https://hooks.zapier.com/hooks/catch/...',
          settings: { autoTrigger: true }
        },
        syncCount: 23,
        features: ['Workflow automation', '5000+ app connections', 'Custom triggers'],
        icon: Zap
      },
      {
        id: '6',
        name: 'Custom Webhooks',
        description: 'Send maintenance events to your custom endpoints',
        category: 'api',
        status: 'connected',
        isEnabled: true,
        config: {
          webhook: 'https://api.yourcompany.com/webhooks/maintenance',
          settings: { events: ['work_order_created', 'work_order_completed'] }
        },
        lastSync: '2024-03-20T14:20:00Z',
        syncCount: 45,
        features: ['Custom endpoints', 'Event streaming', 'Real-time data'],
        icon: Webhook
      }
    ];

    setIntegrations(mockIntegrations);
    setIsLoading(false);
  };

  const toggleIntegration = (integrationId: string) => {
    setIntegrations(prev => 
      prev.map(integration => 
        integration.id === integrationId 
          ? { ...integration, isEnabled: !integration.isEnabled }
          : integration
      )
    );
  };

  const getStatusColor = (status: string) => {
    const colors = {
      connected: 'bg-green-500/20 text-green-300 border-green-500/50',
      disconnected: 'bg-gray-500/20 text-gray-300 border-gray-500/50',
      error: 'bg-red-500/20 text-red-300 border-red-500/50',
      pending: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-500/20 text-gray-300 border-gray-500/50';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected': return <CheckCircle2 className="h-4 w-4" />;
      case 'error': return <AlertTriangle className="h-4 w-4" />;
      default: return <Settings className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      communication: 'bg-blue-500/20 text-blue-300 border-blue-500/50',
      iot: 'bg-purple-500/20 text-purple-300 border-purple-500/50',
      accounting: 'bg-green-500/20 text-green-300 border-green-500/50',
      crm: 'bg-orange-500/20 text-orange-300 border-orange-500/50',
      api: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
      notification: 'bg-red-500/20 text-red-300 border-red-500/50'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-500/20 text-gray-300 border-gray-500/50';
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Integrations Overview */}
      <Card className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Plug className="h-6 w-6 text-purple-400" />
            Integrations Hub
          </CardTitle>
          <p className="text-purple-200">Connect your maintenance system with external tools and services</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <CheckCircle2 className="h-6 w-6 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-400">
                {integrations.filter(i => i.status === 'connected').length}
              </div>
              <div className="text-sm text-gray-300">Connected</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Zap className="h-6 w-6 text-blue-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-400">
                {integrations.filter(i => i.isEnabled).length}
              </div>
              <div className="text-sm text-gray-300">Active</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Database className="h-6 w-6 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-400">
                {integrations.reduce((acc, i) => acc + i.syncCount, 0)}
              </div>
              <div className="text-sm text-gray-300">Total Syncs</div>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg">
              <Shield className="h-6 w-6 text-yellow-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-yellow-400">100%</div>
              <div className="text-sm text-gray-300">Secure</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Integration Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {integrations.map((integration) => (
          <Card key={integration.id} className="bg-gray-900/95 border-gray-700/50">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-800 rounded-lg">
                    <integration.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{integration.name}</h3>
                    <p className="text-gray-300 text-sm">{integration.description}</p>
                  </div>
                </div>
                
                <Switch
                  checked={integration.isEnabled}
                  onCheckedChange={() => toggleIntegration(integration.id)}
                />
              </div>

              <div className="flex items-center gap-2 mb-4">
                <Badge className={`border ${getStatusColor(integration.status)}`}>
                  {getStatusIcon(integration.status)}
                  <span className="ml-1">{integration.status.toUpperCase()}</span>
                </Badge>
                <Badge className={`border ${getCategoryColor(integration.category)}`}>
                  {integration.category.toUpperCase()}
                </Badge>
              </div>

              {/* Features */}
              <div className="mb-4">
                <h4 className="text-white font-medium mb-2">Features:</h4>
                <div className="space-y-1">
                  {integration.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle2 className="h-3 w-3 text-green-400" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Configuration Preview */}
              {integration.config && Object.keys(integration.config).length > 0 && (
                <div className="bg-gray-800/50 rounded-lg p-3 mb-4">
                  <h4 className="text-white font-medium mb-2 flex items-center gap-2">
                    <Key className="h-4 w-4" />
                    Configuration:
                  </h4>
                  <div className="space-y-1 text-sm text-gray-300">
                    {integration.config.apiKey && (
                      <div>API Key: {integration.config.apiKey}</div>
                    )}
                    {integration.config.webhook && (
                      <div>Webhook: {integration.config.webhook.substring(0, 50)}...</div>
                    )}
                    {integration.config.settings && (
                      <div>Settings: {Object.keys(integration.config.settings).join(', ')}</div>
                    )}
                  </div>
                </div>
              )}

              {/* Stats */}
              <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                <div>Syncs: {integration.syncCount}</div>
                {integration.lastSync && (
                  <div>Last sync: {new Date(integration.lastSync).toLocaleDateString()}</div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                {integration.status === 'connected' ? (
                  <>
                    <Button size="sm" variant="outline">
                      <Settings className="h-4 w-4 mr-2" />
                      Configure
                    </Button>
                    <Button size="sm" variant="outline">
                      Test Connection
                    </Button>
                  </>
                ) : (
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                    <Plug className="h-4 w-4 mr-2" />
                    Connect
                  </Button>
                )}
                <Button size="sm" variant="outline">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Docs
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add New Integration */}
      <Card className="bg-gray-900/95 border-purple-500/30">
        <CardHeader>
          <CardTitle className="text-white">Add New Integration</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Input 
              placeholder="Search for integrations..." 
              className="flex-1"
            />
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plug className="h-4 w-4 mr-2" />
              Browse Integrations
            </Button>
            <Button variant="outline">
              <Webhook className="h-4 w-4 mr-2" />
              Custom Webhook
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default IntegrationsHub;
