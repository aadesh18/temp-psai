import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Shield, Users, Zap, Activity } from 'lucide-react';
import { EmergencyMetrics as EmergencyMetricsType } from '@/hooks/useEmergencyData';

interface EmergencyMetricsProps {
  metrics: EmergencyMetricsType;
}

const EmergencyMetrics: React.FC<EmergencyMetricsProps> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-2 sm:gap-4">
      <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950 dark:to-indigo-950 border-blue-200 dark:border-blue-800">
        <CardHeader className="pb-2 px-3 sm:px-6">
          <CardTitle className="text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2">
            <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600 dark:text-blue-400" />
            <span className="truncate text-gray-900 dark:text-gray-100">Response Time</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-3 sm:px-6">
          <div className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-gray-100">↓{metrics.responseTimeImprovement}%</div>
          <p className="text-xs text-gray-700 dark:text-gray-300 truncate">Revolutionary improvement</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-950 dark:to-emerald-950 border-green-200 dark:border-green-800">
        <CardHeader className="pb-2 px-3 sm:px-6">
          <CardTitle className="text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2">
            <Shield className="h-3 w-3 sm:h-4 sm:w-4 text-green-600 dark:text-green-400" />
            <span className="truncate text-gray-900 dark:text-gray-100">Cost Reduction</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-3 sm:px-6">
          <div className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-gray-100">↓{metrics.costReduction}%</div>
          <p className="text-xs text-gray-700 dark:text-gray-300 truncate">AI optimization</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-50 to-violet-100 dark:from-purple-950 dark:to-violet-950 border-purple-200 dark:border-purple-800">
        <CardHeader className="pb-2 px-3 sm:px-6">
          <CardTitle className="text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2">
            <Users className="h-3 w-3 sm:h-4 sm:w-4 text-purple-600 dark:text-purple-400" />
            <span className="truncate text-gray-900 dark:text-gray-100">Claims Speed</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-3 sm:px-6">
          <div className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-gray-100">↑{metrics.claimsProcessingSpeedup}%</div>
          <p className="text-xs text-gray-700 dark:text-gray-300 truncate">Auto-documentation</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-orange-50 to-red-100 dark:from-orange-950 dark:to-red-950 border-orange-200 dark:border-orange-800">
        <CardHeader className="pb-2 px-3 sm:px-6">
          <CardTitle className="text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2">
            <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-orange-600 dark:text-orange-400" />
            <span className="truncate text-gray-900 dark:text-gray-100">Vendor Efficiency</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-3 sm:px-6">
          <div className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-gray-100">↑{metrics.vendorEfficiencyGain}%</div>
          <p className="text-xs text-gray-700 dark:text-gray-300 truncate">Smart coordination</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-yellow-50 to-amber-100 dark:from-yellow-950 dark:to-amber-950 border-yellow-200 dark:border-yellow-800 col-span-2 lg:col-span-1">
        <CardHeader className="pb-2 px-3 sm:px-6">
          <CardTitle className="text-xs sm:text-sm font-medium flex items-center gap-1 sm:gap-2">
            <Activity className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-600 dark:text-yellow-400" />
            <span className="truncate text-gray-900 dark:text-gray-100">Business Continuity</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-3 sm:px-6">
          <div className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-gray-100">{metrics.businessContinuityScore}%</div>
          <p className="text-xs text-gray-700 dark:text-gray-300 truncate">Minimized interruption</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default EmergencyMetrics;