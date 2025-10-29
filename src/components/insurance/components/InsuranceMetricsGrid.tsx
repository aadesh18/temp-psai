
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Target, FileText, TrendingUp, Bell } from 'lucide-react';

interface InsuranceMetricsGridProps {
  claimReadinessScore: number;
  documentsStored: number;
  avgPayoutIncrease: number;
  activeCompliance: number;
}

const InsuranceMetricsGrid: React.FC<InsuranceMetricsGridProps> = ({
  claimReadinessScore,
  documentsStored,
  avgPayoutIncrease,
  activeCompliance,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300 transform hover:-translate-y-1">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold flex items-center text-white">
            <Target className="h-5 w-5 mr-3 text-red-400" />
            Claim-Readiness Score™
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-red-400 mb-2">{claimReadinessScore}/900</div>
          <p className="text-sm text-red-300 font-medium mb-3">Property Risk Score for Insurance</p>
          <Progress value={((claimReadinessScore - 300) / 600) * 100} className="h-2" />
        </CardContent>
      </Card>

      <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300 transform hover:-translate-y-1">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold flex items-center text-white">
            <FileText className="h-5 w-5 mr-3 text-red-400" />
            Documents Secured
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-green-400 mb-2">{documentsStored}</div>
          <p className="text-sm text-green-300 font-medium">AI-tagged & timestamped</p>
        </CardContent>
      </Card>

      <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300 transform hover:-translate-y-1">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold flex items-center text-white">
            <TrendingUp className="h-5 w-5 mr-3 text-red-400" />
            Avg Payout Increase
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-orange-400 mb-2">+{avgPayoutIncrease}%</div>
          <p className="text-sm text-orange-300 font-medium">vs traditional methods</p>
        </CardContent>
      </Card>

      <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300 transform hover:-translate-y-1">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold flex items-center text-white">
            <Bell className="h-5 w-5 mr-3 text-red-400" />
            Active Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-yellow-400 mb-2">{activeCompliance}</div>
          <p className="text-sm text-yellow-300 font-medium">Compliance deadlines</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default InsuranceMetricsGrid;
