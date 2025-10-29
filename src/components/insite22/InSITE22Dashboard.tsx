import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Star, 
  Activity,
  BarChart3,
  Brain,
  Download
} from 'lucide-react';
import VendorPerformanceGrid from './VendorPerformanceGrid';
import PredictiveInsights from './PredictiveInsights';
import AlertsPanel from './AlertsPanel';
import MetricsOverview from './MetricsOverview';

interface InSITE22DashboardProps {
  selectedVendorId?: string;
  selectedPropertyId?: string;
}

const InSITE22Dashboard: React.FC<InSITE22DashboardProps> = ({
  selectedVendorId,
  selectedPropertyId
}) => {
  const [timeframe, setTimeframe] = useState<string>('monthly');
  const [activeTab, setActiveTab] = useState('overview');

  const handleExportReport = () => {
    console.log('Exporting InSITE22 report...');
    // Implementation for report export
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Brain className="h-8 w-8 text-blue-600" />
            InSITE22™ Analytics
          </h1>
          <p className="text-muted-foreground">
            Comprehensive vendor performance tracking and predictive analytics (0-100 scale)
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Select timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
          
          <Button onClick={handleExportReport} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Overall Performance</CardTitle>
            <Activity className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +3 from last month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <div className="flex items-center text-xs text-orange-600">
              <span>2 high priority</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Top Performers</CardTitle>
            <Star className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <div className="flex items-center text-xs text-green-600">
              <span>Above 90 rating</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Feedback Rate</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +5% this month
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance Grid</TabsTrigger>
          <TabsTrigger value="insights">Predictive Insights</TabsTrigger>
          <TabsTrigger value="alerts">Alerts & Actions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <MetricsOverview 
            timeframe={timeframe}
            selectedVendorId={selectedVendorId}
            selectedPropertyId={selectedPropertyId}
          />
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <VendorPerformanceGrid 
            timeframe={timeframe}
            selectedVendorId={selectedVendorId}
            selectedPropertyId={selectedPropertyId}
          />
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <PredictiveInsights 
            timeframe={timeframe}
            selectedVendorId={selectedVendorId}
          />
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <AlertsPanel 
            selectedVendorId={selectedVendorId}
            selectedPropertyId={selectedPropertyId}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default InSITE22Dashboard;
