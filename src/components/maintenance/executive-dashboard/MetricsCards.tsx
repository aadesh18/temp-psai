
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { 
  TrendingUp, 
  TrendingDown, 
  Clock, 
  DollarSign, 
  Users, 
  CheckCircle2
} from 'lucide-react';

interface MetricsCardsProps {
  completionRate: number;
  avgResponseTime: number;
  costEfficiency: number;
  tenantSatisfaction: number;
}

const MetricsCards: React.FC<MetricsCardsProps> = ({
  completionRate,
  avgResponseTime,
  costEfficiency,
  tenantSatisfaction
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-green-500/30">
        <CardContent className="p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-300 text-sm">Completion Rate</p>
              <p className="text-2xl lg:text-3xl font-bold text-white">{completionRate}%</p>
            </div>
            <div className="flex items-center gap-1 text-green-400">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">+5.2%</span>
            </div>
          </div>
          <CheckCircle2 className="h-8 w-8 text-green-400 mt-2" />
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-blue-500/30">
        <CardContent className="p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-300 text-sm">Avg Response Time</p>
              <p className="text-2xl lg:text-3xl font-bold text-white">{avgResponseTime} hours</p>
            </div>
            <div className="flex items-center gap-1 text-blue-400">
              <TrendingDown className="h-4 w-4" />
              <span className="text-sm">-15 min</span>
            </div>
          </div>
          <Clock className="h-8 w-8 text-blue-400 mt-2" />
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-purple-500/30">
        <CardContent className="p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-300 text-sm">Cost Efficiency</p>
              <p className="text-2xl lg:text-3xl font-bold text-white">{costEfficiency}%</p>
            </div>
            <div className="flex items-center gap-1 text-purple-400">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">+3.1%</span>
            </div>
          </div>
          <DollarSign className="h-8 w-8 text-purple-400 mt-2" />
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 border-orange-500/30">
        <CardContent className="p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-300 text-sm">Tenant Satisfaction</p>
              <p className="text-2xl lg:text-3xl font-bold text-white">{tenantSatisfaction}%</p>
            </div>
            <div className="flex items-center gap-1 text-orange-400">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm">+2.8%</span>
            </div>
          </div>
          <Users className="h-8 w-8 text-orange-400 mt-2" />
        </CardContent>
      </Card>
    </div>
  );
};

export default MetricsCards;
