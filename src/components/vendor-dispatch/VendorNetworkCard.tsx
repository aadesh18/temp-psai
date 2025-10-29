import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Star, MapPin, Phone } from 'lucide-react';
import { VendorProfile } from '@/types/vendor-dispatch';
import { getAvailabilityBadge, formatCurrency } from '@/utils/vendor-dispatch-utils';

interface VendorNetworkCardProps {
  vendor: VendorProfile;
}

const VendorNetworkCard: React.FC<VendorNetworkCardProps> = ({ vendor }) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{vendor.name}</CardTitle>
          <Badge variant={getAvailabilityBadge(vendor.availability)}>
            {vendor.availability}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Star className="h-4 w-4 text-yellow-500" />
          <span className="font-semibold">{vendor.rating}</span>
          <span className="text-sm text-muted-foreground">
            ({vendor.performanceMetrics.jobsCompleted} jobs)
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Specialties */}
        <div>
          <div className="text-sm font-medium mb-1">Specialties</div>
          <div className="flex flex-wrap gap-1">
            {vendor.specialties.map((specialty, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {specialty}
              </Badge>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <div className="text-muted-foreground">ETA</div>
            <div className="font-medium">{vendor.estimatedArrival} min</div>
          </div>
          <div>
            <div className="text-muted-foreground">Quality Score</div>
            <div className="font-medium">{vendor.qualityScore}/100</div>
          </div>
          <div>
            <div className="text-muted-foreground">Capacity</div>
            <div className="font-medium">{vendor.currentJobs}/{vendor.maxCapacity}</div>
          </div>
          <div>
            <div className="text-muted-foreground">Revenue MTD</div>
            <div className="font-medium">
              {formatCurrency(vendor.performanceMetrics.revenueThisMonth)}
            </div>
          </div>
        </div>

        {/* Performance Bar */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Performance Score</span>
            <span>{vendor.qualityScore}/100</span>
          </div>
          <Progress value={vendor.qualityScore} className="h-2" />
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button size="sm" className="flex-1">Assign</Button>
          <Button size="sm" variant="outline">
            <MapPin className="h-3 w-3" />
          </Button>
          <Button size="sm" variant="outline">
            <Phone className="h-3 w-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default VendorNetworkCard;