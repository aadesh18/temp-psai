import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Star, 
  CheckCircle, 
  Zap, 
  Phone, 
  MessageSquare, 
  Route 
} from 'lucide-react';
import { VendorProfile, SmartRecommendation } from '@/types/vendor-dispatch';
import { formatCurrency } from '@/utils/vendor-dispatch-utils';

interface VendorRecommendationCardProps {
  vendor: VendorProfile;
  recommendation: SmartRecommendation;
}

const VendorRecommendationCard: React.FC<VendorRecommendationCardProps> = ({ 
  vendor, 
  recommendation 
}) => {
  return (
    <Card className="border-blue-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-600"></div>
              {vendor.name}
            </div>
            <Badge variant="default">Match: {recommendation.matchScore}%</Badge>
          </CardTitle>
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-yellow-500" />
            <span className="font-semibold">{vendor.rating}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-sm text-muted-foreground">ETA</div>
            <div className="font-bold text-green-600">{vendor.estimatedArrival} min</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-muted-foreground">Est. Cost</div>
            <div className="font-bold">{formatCurrency(recommendation.estimatedCost)}</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-muted-foreground">Duration</div>
            <div className="font-bold">{recommendation.estimatedDuration}h</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-muted-foreground">AI Confidence</div>
            <div className="font-bold text-blue-600">{recommendation.aiConfidence}%</div>
          </div>
        </div>

        {/* AI Reasoning */}
        <div>
          <div className="text-sm font-medium mb-2">Why This Vendor?</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {recommendation.reasons.map((reason, index) => (
              <div key={index} className="flex items-start gap-2 text-sm">
                <CheckCircle className="h-3 w-3 mt-1 text-green-600 flex-shrink-0" />
                {reason}
              </div>
            ))}
          </div>
        </div>

        {/* Optimization Benefits */}
        <div>
          <div className="text-sm font-medium mb-2">Optimization Benefits</div>
          <div className="flex flex-wrap gap-2">
            {recommendation.optimizationBenefits.map((benefit, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {benefit}
              </Badge>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button className="flex-1">
            <Zap className="h-4 w-4 mr-2" />
            Smart Dispatch
          </Button>
          <Button variant="outline">
            <Phone className="h-4 w-4 mr-2" />
            Call
          </Button>
          <Button variant="outline">
            <MessageSquare className="h-4 w-4 mr-2" />
            Message
          </Button>
          <Button variant="outline">
            <Route className="h-4 w-4 mr-2" />
            Track
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default VendorRecommendationCard;