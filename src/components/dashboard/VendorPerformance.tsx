
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Star, TrendingUp, TrendingDown, Minus, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Vendor } from '@/types';

interface VendorPerformanceProps {
  vendors: Vendor[];
  onViewAll: () => void;
}

const VendorPerformance: React.FC<VendorPerformanceProps> = ({ 
  vendors, 
  onViewAll 
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving':
        return <TrendingUp className="h-3 w-3 text-green-400" />;
      case 'declining':
        return <TrendingDown className="h-3 w-3 text-red-400" />;
      default:
        return <Minus className="h-3 w-3 text-gray-400" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 80) return 'text-blue-400';
    if (score >= 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  // Get inSITE22 score from vendor data, fallback to performance score if not available
  const getInSITE22Score = (vendor: Vendor) => {
    return vendor.inSITE22?.overallScore || vendor.performance.overallScore;
  };

  // Get inSITE22 trend from vendor data, fallback to performance trend if not available
  const getInSITE22Trend = (vendor: Vendor) => {
    return vendor.inSITE22?.trend || vendor.performance.workQuality.trend;
  };

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <Card className="overflow-hidden">
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer hover:bg-gradient-to-r hover:from-gray-50 dark:hover:from-slate-700/30 hover:to-transparent transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
                  Vendor Performance
                </CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-400 font-medium">Top performing vendors (inSITE22 scores)</CardDescription>
              </div>
              <ChevronDown className={`h-5 w-5 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </div>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="pt-0">
            <div className="space-y-2">
              {vendors.length === 0 ? (
                <div className="py-6 text-center text-gray-500 dark:text-gray-400">
                  No vendor data available
                </div>
              ) : (
                vendors
                  .sort((a, b) => getInSITE22Score(b) - getInSITE22Score(a))
                  .map((vendor, index) => (
                    <div 
                      key={vendor.id}
                      className="flex items-center justify-between p-4 rounded-xl hover:bg-gradient-to-r hover:from-gray-50 dark:hover:from-slate-700/30 hover:to-transparent cursor-pointer transition-all duration-300 border border-gray-200/50 dark:border-slate-700/50 hover:shadow-md hover:-translate-y-0.5 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm animate-slide-up"
                      style={{ animationDelay: `${index * 75}ms` }}
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-sm text-gray-900 dark:text-gray-100 truncate">{vendor.company}</h4>
                          {vendor.isPriority && (
                            <Star className="h-3 w-3 text-amber-400 fill-current" />
                          )}
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 capitalize">
                          {vendor.category.replace('_', ' ')} • {vendor.performance.totalJobs} jobs
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getTrendIcon(getInSITE22Trend(vendor))}
                        <span className={`font-bold text-sm ${getScoreColor(getInSITE22Score(vendor))}`}>
                          {Math.round(getInSITE22Score(vendor))}
                        </span>
                      </div>
                    </div>
                  ))
              )}
            </div>
            
            <div className="pt-4">
              <Button 
                variant="outline"
                className="w-full"
                size="sm" 
                onClick={onViewAll}
              >
                View All Vendors
              </Button>
            </div>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
};

export default VendorPerformance;
