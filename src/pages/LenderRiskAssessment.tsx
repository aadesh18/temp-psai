
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import PropertyRiskScoreCard from '@/components/lender/PropertyRiskScoreCard';
import RiskBreakdownChart from '@/components/lender/RiskBreakdownChart';
import RiskAlertsPanel from '@/components/lender/RiskAlertsPanel';
import HistoricalTrendsChart from '@/components/lender/HistoricalTrendsChart';
import { mockLenderDashboardData, mockPropertyRiskScores, mockRiskAlerts } from '@/data/lender-mock-data';
import { Building, TrendingUp, AlertTriangle, Shield } from 'lucide-react';

const LenderRiskAssessment: React.FC = () => {
  const [dashboardData, setDashboardData] = useState(mockLenderDashboardData);
  const [selectedProperty, setSelectedProperty] = useState(mockPropertyRiskScores[0]);
  const [alerts, setAlerts] = useState(mockRiskAlerts);

  const handleAcknowledgeAlert = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
  };

  const getPortfolioTrendColor = (trend: string) => {
    switch (trend) {
      case 'improving':
        return 'text-green-500';
      case 'declining':
        return 'text-red-500';
      default:
        return 'text-blue-500';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              LendShield Analytics™
            </h1>
          </div>
          <p className="text-xl text-gray-300 mb-1">
            Lender Risk Assessment
          </p>
          <p className="text-gray-400">
            Comprehensive property risk analysis and portfolio monitoring
          </p>
        </div>
        <Button variant="outline" className="text-white border-white/30">
          <Shield className="h-4 w-4 mr-2" />
          Generate Report
        </Button>
      </div>

      {/* Portfolio Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">Total Properties</p>
                <p className="text-2xl font-bold text-white">{dashboardData.totalProperties}</p>
              </div>
              <Building className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">Average Risk Score</p>
                <p className="text-2xl font-bold text-white">{dashboardData.averageRiskScore}</p>
              </div>
              <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                {Math.round(dashboardData.averageRiskScore / 100)}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">High Risk Properties</p>
                <p className="text-2xl font-bold text-white">{dashboardData.highRiskProperties}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400">Portfolio Trend</p>
                <p className={`text-2xl font-bold capitalize ${getPortfolioTrendColor(dashboardData.portfolioTrend)}`}>
                  {dashboardData.portfolioTrend}
                </p>
              </div>
              <TrendingUp className={`h-8 w-8 ${getPortfolioTrendColor(dashboardData.portfolioTrend)}`} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Risk Score and Breakdown */}
        <div className="space-y-6">
          <PropertyRiskScoreCard
            score={selectedProperty.riskScore}
            confidenceLevel={selectedProperty.confidenceLevel}
            trend="stable"
            lastUpdated={selectedProperty.lastUpdated}
          />
          
          <RiskBreakdownChart
            scoreBreakdown={selectedProperty.scoreBreakdown}
          />
        </div>

        {/* Middle Column - Historical Trends */}
        <div className="lg:col-span-1">
          <HistoricalTrendsChart
            data={selectedProperty.historicalScores}
            className="h-full"
          />
        </div>

        {/* Right Column - Alerts */}
        <div>
          <RiskAlertsPanel
            alerts={alerts}
            onAcknowledge={handleAcknowledgeAlert}
            className="h-full"
          />
        </div>
      </div>

      {/* Compliance Status */}
      <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-white">Compliance Status Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-500 mb-2">
                {dashboardData.complianceStatus.compliant}
              </div>
              <div className="text-sm text-gray-400">Compliant Properties</div>
              <Badge variant="outline" className="mt-2 text-green-400 border-green-400">
                Good Standing
              </Badge>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-500 mb-2">
                {dashboardData.complianceStatus.atRisk}
              </div>
              <div className="text-sm text-gray-400">At-Risk Properties</div>
              <Badge variant="outline" className="mt-2 text-yellow-400 border-yellow-400">
                Monitor Closely
              </Badge>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-500 mb-2">
                {dashboardData.complianceStatus.nonCompliant}
              </div>
              <div className="text-sm text-gray-400">Non-Compliant Properties</div>
              <Badge variant="outline" className="mt-2 text-red-400 border-red-400">
                Immediate Action
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LenderRiskAssessment;
