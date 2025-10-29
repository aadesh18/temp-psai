
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign } from 'lucide-react';

interface CostSavingsData {
  preventiveCost: number;
  reactiveAvoidance: number;
  totalSavings: number;
}

interface CostSavingsCardProps {
  costSavings: CostSavingsData;
}

const CostSavingsCard: React.FC<CostSavingsCardProps> = ({ costSavings }) => {
  return (
    <Card className="bg-gradient-to-r from-green-600 to-blue-600 text-white border-red-500/20 shadow-3d">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          Predicted Cost Savings This Quarter
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold">${costSavings.preventiveCost.toLocaleString()}</p>
            <p className="text-sm opacity-90">Preventive Maintenance Cost</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">${costSavings.reactiveAvoidance.toLocaleString()}</p>
            <p className="text-sm opacity-90">Reactive Costs Avoided</p>
          </div>
          <div className="text-center border-l border-white/20 pl-4">
            <p className="text-3xl font-bold">${costSavings.totalSavings.toLocaleString()}</p>
            <p className="text-sm opacity-90">Net Savings</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CostSavingsCard;
