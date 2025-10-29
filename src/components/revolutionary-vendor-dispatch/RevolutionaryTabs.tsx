import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Brain, 
  DollarSign, 
  Zap, 
  Video, 
  TrendingUp, 
  MapPin, 
  Activity, 
  Sparkles 
} from 'lucide-react';
import { VendorDispatchMetrics } from '@/types/revolutionary-vendor-dispatch';

// Sub-components
import AIDispatchEngine from '../vendor-dispatch/components/AIDispatchEngine';
import EconomicIntelligence from '../vendor-dispatch/components/EconomicIntelligence';
import PredictivePreventionHub from '../vendor-dispatch/components/PredictivePreventionHub';
import OmnichannelCommunications from '../vendor-dispatch/components/OmnichannelCommunications';
import VendorPerformanceOptimizer from '../vendor-dispatch/components/VendorPerformanceOptimizer';
import InsuranceIntegrationPortal from '../vendor-dispatch/components/InsuranceIntegrationPortal';
import RealTimeDataSync from '../vendor-dispatch/components/RealTimeDataSync';
import AdvancedAIFeatures from '../vendor-dispatch/components/AdvancedAIFeatures';

interface RevolutionaryTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  metrics: VendorDispatchMetrics;
  onPredictiveAlert: (alert: any) => void;
}

const RevolutionaryTabs: React.FC<RevolutionaryTabsProps> = ({
  activeTab,
  onTabChange,
  metrics,
  onPredictiveAlert
}) => {
  const tabs = [
    { value: 'ai-dispatch', label: 'AI Engine', icon: Brain, color: 'bg-blue-600' },
    { value: 'economics', label: 'Economics', icon: DollarSign, color: 'bg-green-600' },
    { value: 'prevention', label: 'Prevention', icon: Zap, color: 'bg-purple-600' },
    { value: 'communications', label: 'Omnichannel', icon: Video, color: 'bg-orange-600' },
    { value: 'performance', label: 'Performance', icon: TrendingUp, color: 'bg-yellow-600' },
    { value: 'insurance', label: 'Insurance', icon: MapPin, color: 'bg-red-600' },
    { value: 'real-time-sync', label: 'Real-Time', icon: Activity, color: 'bg-cyan-600' },
    { value: 'advanced-ai', label: 'Advanced AI', icon: Sparkles, color: 'bg-indigo-600' }
  ];

  return (
    <Card className="bg-gray-900/95 border-red-500/30">
      <CardContent className="p-0">
        <Tabs value={activeTab} onValueChange={onTabChange}>
          <div className="border-b border-red-500/30 px-6 pt-6">
            <TabsList className="grid w-full grid-cols-4 md:grid-cols-8 bg-gray-800/50">
              {tabs.map((tab) => {
                const IconComponent = tab.icon;
                return (
                  <TabsTrigger 
                    key={tab.value}
                    value={tab.value} 
                    className={`data-[state=active]:${tab.color}`}
                  >
                    <IconComponent className="h-4 w-4 mr-2" />
                    {tab.label}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>
          
          <div className="p-6">
            <TabsContent value="ai-dispatch" className="mt-0">
              <AIDispatchEngine 
                metrics={metrics}
                onPredictiveAlert={onPredictiveAlert}
              />
            </TabsContent>
            
            <TabsContent value="economics" className="mt-0">
              <EconomicIntelligence />
            </TabsContent>
            
            <TabsContent value="prevention" className="mt-0">
              <PredictivePreventionHub />
            </TabsContent>
            
            <TabsContent value="communications" className="mt-0">
              <OmnichannelCommunications />
            </TabsContent>
            
            <TabsContent value="performance" className="mt-0">
              <VendorPerformanceOptimizer />
            </TabsContent>
            
            <TabsContent value="insurance" className="mt-0">
              <InsuranceIntegrationPortal />
            </TabsContent>
            
            <TabsContent value="real-time-sync" className="mt-0">
              <RealTimeDataSync />
            </TabsContent>
            
            <TabsContent value="advanced-ai" className="mt-0">
              <AdvancedAIFeatures />
            </TabsContent>
          </div>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default RevolutionaryTabs;