
import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import InSITE22Logo from '@/components/ui/insite22-logo';
import { Clock, MapPin, Star, CheckCircle2, Zap, Activity } from 'lucide-react';
import { VendorDispatchRecommendation } from './types';
import { getInSITE22ScoreColor, getInSITE22ScoreBadge, getInSITE22ScoreLabel } from './utils';

interface VendorRecommendationCardProps {
  vendor: VendorDispatchRecommendation;
  index: number;
  isDispatchActive: boolean;
  selectedVendor: string | null;
  onDispatch: (vendorId: string) => void;
  onViewDetails: (vendorId: string, e: React.MouseEvent) => void;
}

const VendorRecommendationCard: React.FC<VendorRecommendationCardProps> = ({
  vendor,
  index,
  isDispatchActive,
  selectedVendor,
  onDispatch,
  onViewDetails
}) => {
  return (
    <div
      className={`p-4 rounded-lg border transition-all duration-200 ${
        index === 0 
          ? 'bg-green-500/10 border-green-500/30 ring-2 ring-green-500/20' 
          : 'bg-gray-800/50 border-gray-700 hover:border-gray-600'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-white">{vendor.vendorName}</h4>
            {index === 0 && (
              <Badge variant="secondary" className="bg-green-600 text-white">
                AI Recommended
              </Badge>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="flex items-center gap-2 mb-1">
              <InSITE22Logo size="sm" />
              <div className={`text-lg font-bold ${getInSITE22ScoreColor(vendor.inSITE22Score)}`}>
                {vendor.inSITE22Score}
              </div>
            </div>
            <div className="text-xs text-gray-400">inSITE22™ Score</div>
            <Badge className={`text-xs ${getInSITE22ScoreBadge(vendor.inSITE22Score)}`}>
              {getInSITE22ScoreLabel(vendor.inSITE22Score)}
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 text-blue-400" />
          <span className="text-gray-300">ETA: {vendor.estimatedArrival}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-green-400" />
          <span className="text-gray-300">${vendor.costEstimate}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Star className="h-4 w-4 text-yellow-400" />
          <span className="text-gray-300">{vendor.successProbability}% Success</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <CheckCircle2 className="h-4 w-4 text-purple-400" />
          <span className="text-gray-300">{vendor.totalJobs} Jobs</span>
        </div>
      </div>

      <div className="mb-4">
        <h5 className="text-sm font-medium text-gray-300 mb-2">AI Analysis:</h5>
        <div className="flex flex-wrap gap-1">
          {vendor.reasons.map((reason, idx) => (
            <Badge key={idx} variant="outline" className="text-xs border-blue-500/30 text-blue-300">
              {reason}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          onClick={() => onDispatch(vendor.vendorId)}
          disabled={isDispatchActive && selectedVendor === vendor.vendorId}
          className={`flex-1 ${
            index === 0 
              ? 'bg-green-600 hover:bg-green-700' 
              : 'bg-blue-600 hover:bg-blue-700'
          } text-white`}
        >
          {isDispatchActive && selectedVendor === vendor.vendorId ? (
            <>
              <Activity className="h-4 w-4 mr-2 animate-spin" />
              Dispatching...
            </>
          ) : (
            <>
              <Zap className="h-4 w-4 mr-2" />
              Smart Dispatch
            </>
          )}
        </Button>
        <Button 
          variant="outline" 
          className="border-gray-600 text-gray-300 hover:bg-gray-800"
          onClick={(e) => onViewDetails(vendor.vendorId, e)}
        >
          Details
        </Button>
      </div>
    </div>
  );
};

export default VendorRecommendationCard;
