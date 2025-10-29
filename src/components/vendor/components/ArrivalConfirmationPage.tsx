import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowLeft, 
  MapPin, 
  Phone, 
  MoreHorizontal,
  CheckCircle,
  User,
  Shield
} from 'lucide-react';

interface UrgentJob {
  id: string;
  title: string;
  description: string;
  alertType: 'urgent' | 'emergency';
  trackingNumber: string;
  propertyName: string;
  propertyAddress: string;
  tenantPhone: string;
  coordinates?: { lat: number; lng: number };
  timeReceived: string;
  estimatedDuration: string;
}

interface ArrivalConfirmationPageProps {
  job: UrgentJob;
  onBack: () => void;
  onShowVendorBadge: () => void;
}

const ArrivalConfirmationPage: React.FC<ArrivalConfirmationPageProps> = ({
  job,
  onBack,
  onShowVendorBadge
}) => {
  console.log('ArrivalConfirmationPage rendering with job:', job);
  
  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-red-600 via-black to-red-900">
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent_50%)]"></div>
      
      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-black/20 backdrop-blur-sm">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="text-center">
            <p className="text-white font-semibold">Arrival Confirmed</p>
            <p className="text-white/70 text-sm">#{job.trackingNumber}</p>
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Status Badge */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-green-600/20 border border-green-500/30 rounded-full px-4 py-2 backdrop-blur-sm">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span className="text-green-400 font-medium">In Progress</span>
            </div>
          </div>

          {/* Tenant Information Card */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                {/* Tenant Avatar */}
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <User className="h-8 w-8 text-white/60" />
                </div>
                
                {/* Tenant Info */}
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-lg">Tenant</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <MapPin className="h-4 w-4 text-white/60" />
                    <span className="text-white/80 text-sm">{job.propertyName}</span>
                  </div>
                  <p className="text-white/70 text-sm mt-1">{job.propertyAddress}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-4">
                <Button
                  onClick={() => window.open(`tel:${job.tenantPhone}`)}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call
                </Button>
                <Button
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Display Vendor Badge Button */}
          <Button
            onClick={() => {
              console.log('Display Vendor Badge button clicked');
              onShowVendorBadge();
            }}
            className="w-full h-16 bg-red-600 hover:bg-red-700 text-white font-semibold text-lg"
          >
            <Shield className="h-6 w-6 mr-3" />
            Display Vendor Badge
          </Button>

          {/* Job Details */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20">
            <CardContent className="p-4 space-y-3">
              <div>
                <h4 className="text-white font-semibold mb-2">Job Details</h4>
                <p className="text-white/80 text-sm">{job.title}</p>
              </div>
              
              <div className="pt-2 border-t border-white/10">
                <p className="text-white/70 text-xs">Description</p>
                <p className="text-white/80 text-sm mt-1">{job.description}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ArrivalConfirmationPage;