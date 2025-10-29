import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plug, Cloud, Database, Activity, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { TabType } from '@/types/api-integration';
import { mockAPIEndpoints, mockExternalSystems, mockAPIStats } from '@/data/api-integration-data';
import StatsCards from '@/components/api-integration/StatsCards';
import EndpointsTab from '@/components/api-integration/EndpointsTab';
import SystemsTab from '@/components/api-integration/SystemsTab';

const APIIntegrationManager: React.FC = () => {
  const { toast } = useToast();
  const [selectedTab, setSelectedTab] = useState<TabType>('endpoints');
  
  const apiEndpoints = mockAPIEndpoints;
  const externalSystems = mockExternalSystems;
  const apiStats = mockAPIStats;

  const testEndpoint = async (endpointId: string) => {
    const endpoint = apiEndpoints.find(e => e.id === endpointId);
    if (!endpoint) return;

    toast({
      title: "Testing Endpoint",
      description: `Testing ${endpoint.name}...`
    });

    // Simulate API test
    setTimeout(() => {
      toast({
        title: "Test Complete",
        description: `${endpoint.name} responded successfully in ${Math.floor(Math.random() * 500) + 100}ms`
      });
    }, 2000);
  };


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Plug className="h-6 w-6 text-primary" />
            API Integration Manager
          </h3>
          <p className="text-muted-foreground">Manage external system integrations and API endpoints</p>
        </div>
        <Button>
          <Plug className="h-4 w-4 mr-2" />
          Add Integration
        </Button>
      </div>

      {/* Stats Cards */}
      <StatsCards stats={apiStats} />

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <Button
          variant={selectedTab === 'endpoints' ? 'default' : 'outline'}
          onClick={() => setSelectedTab('endpoints')}
        >
          <Cloud className="h-4 w-4 mr-2" />
          API Endpoints
        </Button>
        <Button
          variant={selectedTab === 'systems' ? 'default' : 'outline'}
          onClick={() => setSelectedTab('systems')}
        >
          <Database className="h-4 w-4 mr-2" />
          External Systems
        </Button>
        <Button
          variant={selectedTab === 'monitoring' ? 'default' : 'outline'}
          onClick={() => setSelectedTab('monitoring')}
        >
          <Activity className="h-4 w-4 mr-2" />
          Monitoring
        </Button>
        <Button
          variant={selectedTab === 'security' ? 'default' : 'outline'}
          onClick={() => setSelectedTab('security')}
        >
          <Lock className="h-4 w-4 mr-2" />
          Security
        </Button>
      </div>

      {/* Content */}
      {selectedTab === 'endpoints' && (
        <EndpointsTab endpoints={apiEndpoints} onTestEndpoint={testEndpoint} />
      )}
      {selectedTab === 'systems' && (
        <SystemsTab systems={externalSystems} />
      )}
      {selectedTab === 'monitoring' && (
        <Card>
          <CardHeader>
            <CardTitle>API Monitoring Dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Real-time API monitoring and performance metrics coming soon...</p>
          </CardContent>
        </Card>
      )}
      {selectedTab === 'security' && (
        <Card>
          <CardHeader>
            <CardTitle>Security & Authentication</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">API security management and authentication settings coming soon...</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default APIIntegrationManager;