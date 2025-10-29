import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart3 } from 'lucide-react';
import { useAnalyticsEngine } from '@/hooks/useAnalyticsEngine';
import { TabType } from '@/types/analytics-engine';
import LoadingState from '@/components/analytics-engine/LoadingState';
import ErrorState from '@/components/analytics-engine/ErrorState';
import Header from '@/components/analytics-engine/Header';
import MetricsCards from '@/components/analytics-engine/MetricsCards';
import OverviewTab from '@/components/analytics-engine/OverviewTab';
import PatternsTab from '@/components/analytics-engine/PatternsTab';
import InsightsTab from '@/components/analytics-engine/InsightsTab';
import PatternHeatMap from './PatternHeatMap';
import TrendAnalysisChart from './TrendAnalysisChart';
import VendorPerformanceDeepDive from './VendorPerformanceDeepDive';
import PredictiveAnalytics from './PredictiveAnalytics';
import AutomationEngine from './AutomationEngine';
import RealTimeMonitoring from './RealTimeMonitoring';
import IntegrationHub from './IntegrationHub';
import AutomatedReporting from './AutomatedReporting';

const AnalyticsEngine: React.FC = () => {
  const { analysis, loading, error, runPatternDetection, dismissInsight, actOnInsight, refreshData } = useAnalyticsEngine();
  const [selectedTab, setSelectedTab] = useState<TabType>('overview');

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return <ErrorState error={error} />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Header 
        onRunDetection={runPatternDetection}
        onRefresh={refreshData}
        loading={loading}
      />

      {/* Key Metrics Cards */}
      <MetricsCards metrics={analysis.metrics} />

      {/* Main Content Tabs */}
      <Tabs value={selectedTab} onValueChange={(value) => setSelectedTab(value as TabType)}>
        <TabsList className="grid w-full grid-cols-6 lg:grid-cols-12">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="heatmap">Heat Map</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="patterns">Patterns</TabsTrigger>
          <TabsTrigger value="vendors">Vendors</TabsTrigger>
          <TabsTrigger value="predictive">Predictive</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
          <TabsTrigger value="automation">Automation</TabsTrigger>
          <TabsTrigger value="realtime">Real-time</TabsTrigger>
          <TabsTrigger value="integration">Integration</TabsTrigger>
          <TabsTrigger value="reporting">Reporting</TabsTrigger>
          <TabsTrigger value="dashboard">Executive</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <OverviewTab 
            patterns={analysis.patterns} 
            recommendations={analysis.recommendations} 
          />
        </TabsContent>

        <TabsContent value="patterns" className="space-y-4">
          <PatternsTab patterns={analysis.patterns} />
        </TabsContent>

        <TabsContent value="vendors" className="space-y-4">
          <VendorPerformanceDeepDive vendorPatterns={analysis.vendorPatterns} />
        </TabsContent>

        <TabsContent value="heatmap" className="space-y-4">
          <PatternHeatMap patterns={analysis.patterns} />
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <TrendAnalysisChart patterns={analysis.patterns} />
        </TabsContent>

        <TabsContent value="predictive" className="space-y-4">
          <PredictiveAnalytics patterns={analysis.patterns} insights={analysis.insights} />
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <InsightsTab 
            patterns={analysis.patterns}
            insights={analysis.insights}
            onRunDetection={runPatternDetection}
            onActOnInsight={actOnInsight}
            onDismissInsight={dismissInsight}
            isRunning={loading}
          />
        </TabsContent>

        <TabsContent value="automation" className="space-y-4">
          <AutomationEngine />
        </TabsContent>

        <TabsContent value="realtime" className="space-y-4">
          <RealTimeMonitoring />
        </TabsContent>

        <TabsContent value="integration" className="space-y-4">
          <IntegrationHub />
        </TabsContent>

        <TabsContent value="reporting" className="space-y-4">
          <AutomatedReporting />
        </TabsContent>

        <TabsContent value="dashboard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Executive Dashboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Executive dashboard coming soon with C-level insights and strategic recommendations.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AnalyticsEngine;