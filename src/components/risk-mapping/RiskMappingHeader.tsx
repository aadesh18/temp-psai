import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Map, 
  Settings, 
  MapPin, 
  AlertTriangle, 
  Activity, 
  TrendingUp 
} from 'lucide-react';
import { PortfolioStats } from './types';

interface RiskMappingHeaderProps {
  portfolioStats: PortfolioStats;
  getRiskColor: (score: number) => string;
  getRiskLevel: (score: number) => string;
}

const RiskMappingHeader: React.FC<RiskMappingHeaderProps> = ({
  portfolioStats,
  getRiskColor,
  getRiskLevel
}) => {
  return (
    <div className="glass-morphism border-b border-border/50 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg shadow-3d">
            <Map className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground text-shadow">Risk Mapping Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Monitor portfolio-wide risk factors across all properties
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-4">
          <Button variant="outline" size="sm" className="hidden sm:flex">
            <Settings className="h-4 w-4 mr-2" />
            Configure Alerts
          </Button>
          <Button variant="outline" size="sm">
            <span className="hidden sm:inline">Export Report</span>
            <span className="sm:hidden">Export</span>
          </Button>
        </div>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <Card className="glass-morphism shadow-3d hover:shadow-3d-hover transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Properties</p>
                <p className="text-2xl font-bold text-foreground">{portfolioStats.totalProperties}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-morphism shadow-3d hover:shadow-3d-hover transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              <div>
                <p className="text-sm text-muted-foreground">At Risk</p>
                <p className="text-2xl font-bold text-destructive">{portfolioStats.propertiesAtRisk}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-morphism shadow-3d hover:shadow-3d-hover transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Active Alerts</p>
                <p className="text-2xl font-bold text-primary">{portfolioStats.activeAlerts}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-morphism shadow-3d hover:shadow-3d-hover transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Avg Risk Score</p>
                <div className="flex items-center gap-2">
                  <p className="text-2xl font-bold text-foreground">{portfolioStats.avgRiskScore}</p>
                  <Badge 
                    variant="outline" 
                    className="text-xs border-current"
                    style={{ color: getRiskColor(portfolioStats.avgRiskScore) }}
                  >
                    {getRiskLevel(portfolioStats.avgRiskScore)}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RiskMappingHeader;