import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockSensors, mockAutomatedActions } from '@/data/iot-mock-data';
import IoTHeader from '@/components/iot-integration/IoTHeader';
import CriticalAlertsBanner from '@/components/iot-integration/CriticalAlertsBanner';
import SensorCard from '@/components/iot-integration/SensorCard';
import AutomationRulesTab from '@/components/iot-integration/AutomationRulesTab';
import AnalyticsTab from '@/components/iot-integration/AnalyticsTab';

const IoTIntegrationHub: React.FC = () => {
  const [sensors] = useState(mockSensors);
  const [automatedActions] = useState(mockAutomatedActions);

  const activeSensors = sensors.filter(s => s.status !== 'offline').length;
  const criticalAlerts = sensors.filter(s => s.status === 'critical').length;
  const criticalSensors = sensors.filter(s => s.status === 'critical');

  return (
    <div className="space-y-6">
      <IoTHeader activeSensors={activeSensors} criticalAlerts={criticalAlerts} />
      
      <CriticalAlertsBanner criticalSensors={criticalSensors} />

      <Tabs defaultValue="sensors" className="space-y-4">
        <TabsList>
          <TabsTrigger value="sensors">Live Sensors</TabsTrigger>
          <TabsTrigger value="automation">Automation Rules</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="sensors" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sensors.map((sensor) => (
              <SensorCard key={sensor.id} sensor={sensor} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="automation" className="space-y-4">
          <AutomationRulesTab automatedActions={automatedActions} />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <AnalyticsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default IoTIntegrationHub;