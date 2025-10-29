import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockPredictiveAlerts, mockEquipmentHealth } from './predictive-maintenance/data';
import { calculateTotalSavings, calculateAverageConfidence } from './predictive-maintenance/utils';
import MetricsCards from './predictive-maintenance/MetricsCards';
import PredictiveAlertCard from './predictive-maintenance/PredictiveAlertCard';
import EquipmentHealthCard from './predictive-maintenance/EquipmentHealthCard';
import InsightsPanel from './predictive-maintenance/InsightsPanel';

const AIPredictiveMaintenanceHub: React.FC = () => {
  const [predictiveAlerts] = useState(mockPredictiveAlerts);
  const [equipmentHealth] = useState(mockEquipmentHealth);

  const totalPotentialSavings = calculateTotalSavings(predictiveAlerts);
  const averageConfidence = calculateAverageConfidence(predictiveAlerts);

  return (
    <div className="space-y-6">
      {/* Header & Summary */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Predictive Maintenance Hub</h1>
          <p className="text-muted-foreground">Prevent failures before they happen with AI-powered insights</p>
        </div>
        <div className="flex gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">${totalPotentialSavings.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Potential Savings</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{averageConfidence.toFixed(0)}%</div>
            <div className="text-sm text-muted-foreground">AI Confidence</div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <MetricsCards predictiveAlerts={predictiveAlerts} equipmentHealth={equipmentHealth} />

      <Tabs defaultValue="alerts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="alerts">Predictive Alerts</TabsTrigger>
          <TabsTrigger value="health">Equipment Health</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="space-y-4">
          {predictiveAlerts.map((alert) => (
            <PredictiveAlertCard key={alert.id} alert={alert} />
          ))}
        </TabsContent>

        <TabsContent value="health" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {equipmentHealth.map((equipment) => (
              <EquipmentHealthCard key={equipment.id} equipment={equipment} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <InsightsPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AIPredictiveMaintenanceHub;