import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Package, Building } from 'lucide-react';

interface HighLevelStatsCardsProps {
  lowStockItems: number;
  accessibleProperties: number;
}

export const HighLevelStatsCards: React.FC<HighLevelStatsCardsProps> = ({
  lowStockItems,
  accessibleProperties
}) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-3">
          <div className="flex items-center space-x-2">
            <Package className="h-6 w-6 text-orange-400" />
            <div>
              <p className="text-lg font-bold text-white">{lowStockItems}</p>
              <p className="text-xs text-white/80">Low Stock Items</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-3">
          <div className="flex items-center space-x-2">
            <Building className="h-6 w-6 text-purple-400" />
            <div>
              <p className="text-lg font-bold text-white">{accessibleProperties}</p>
              <p className="text-xs text-white/80">Properties</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
