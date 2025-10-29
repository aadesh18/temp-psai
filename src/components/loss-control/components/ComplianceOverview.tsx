
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { BarChart3 } from 'lucide-react';

interface ComplianceOverviewProps {
  complianceScore: number;
}

const ComplianceOverview = ({ complianceScore }: ComplianceOverviewProps) => {
  return (
    <Card className="shadow-3d hover:shadow-3d-hover">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-white">
          <BarChart3 className="h-6 w-6 text-red-400" />
          Overall Compliance Score
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-lg font-medium text-gray-300">Property Compliance Rating</span>
            <span className="text-4xl font-bold text-red-400">{complianceScore}%</span>
          </div>
          <Progress value={complianceScore} className="h-3" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4 bg-green-600/10 rounded-xl border border-green-500/20">
              <div className="text-2xl font-bold text-green-400 mb-1">FEMA Ready</div>
              <div className="text-sm text-green-300">Business Continuity</div>
            </div>
            <div className="p-4 bg-orange-600/10 rounded-xl border border-orange-500/20">
              <div className="text-2xl font-bold text-orange-400 mb-1">NFPA Compliant</div>
              <div className="text-sm text-orange-300">Fire Protection</div>
            </div>
            <div className="p-4 bg-purple-600/10 rounded-xl border border-purple-500/20">
              <div className="text-2xl font-bold text-purple-400 mb-1">AI Monitored</div>
              <div className="text-sm text-purple-300">24/7 Assessment</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ComplianceOverview;
