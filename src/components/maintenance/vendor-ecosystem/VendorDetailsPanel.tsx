
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import InSITE22Logo from '@/components/ui/insite22-logo';
import { 
  MapPin, 
  Navigation, 
  Clock, 
  Zap,
  Users,
  Activity,
  CheckCircle2
} from 'lucide-react';
import { VendorLocation } from './types';

interface VendorDetailsPanelProps {
  vendor: VendorLocation | null;
  onClose?: () => void;
}

const VendorDetailsPanel: React.FC<VendorDetailsPanelProps> = ({ vendor, onClose }) => {
  const getInSITE22ScoreColor = (score: number) => {
    if (score >= 90) return 'from-green-500 to-blue-500';
    if (score >= 85) return 'from-blue-500 to-cyan-500';
    if (score >= 75) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-rose-500';
  };

  const getStatusText = (status: string) => {
    const text = {
      available: 'Available',
      working: 'Working',
      en_route: 'En Route',
      offline: 'Offline'
    };
    return text[status as keyof typeof text] || status;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      available: 'bg-green-500',
      working: 'bg-blue-500',
      en_route: 'bg-yellow-500',
      offline: 'bg-gray-500'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-500';
  };

  return (
    <Card className="bg-gray-900/95 border-red-500/30">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Users className="h-5 w-5 text-blue-500" />
          Vendor Details
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {vendor ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">{vendor.name}</h3>
              <Badge variant="secondary" className={`${getStatusColor(vendor.status)} text-white`}>
                {getStatusText(vendor.status)}
              </Badge>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <MapPin className="h-4 w-4" />
                <span>{vendor.distance || 'Unknown distance'}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Activity className="h-4 w-4" />
                <span>{vendor.currentJobs || 0} active jobs</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>{vendor.totalJobs || vendor.completedJobs || 0} total jobs</span>
              </div>
              {vendor.eta && (
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Clock className="h-4 w-4" />
                  <span>{vendor.eta}</span>
                </div>
              )}
            </div>

            {/* InSITE22 Score */}
            <div className="bg-gray-800/50 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <InSITE22Logo size="sm" />
                  <span className="text-sm text-gray-300">Score</span>
                </div>
                <span className="text-xl font-bold text-green-400">{vendor.inSITE22Score}</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className={`bg-gradient-to-r ${getInSITE22ScoreColor(vendor.inSITE22Score)} h-2 rounded-full transition-all duration-500`}
                  style={{ width: `${vendor.inSITE22Score}%` }}
                ></div>
              </div>
              <div className="text-xs text-gray-400 mt-1 text-center">
                {vendor.inSITE22Score >= 90 ? 'EXCELLENT' : 
                 vendor.inSITE22Score >= 85 ? 'GOOD' : 
                 vendor.inSITE22Score >= 75 ? 'FAIR' : 'NEEDS IMPROVEMENT'}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full">
                <Navigation className="h-4 w-4 mr-2" />
                Send Route
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                <Zap className="h-4 w-4 mr-2" />
                Assign Job
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                <Users className="h-4 w-4 mr-2" />
                Contact Vendor
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <MapPin className="h-12 w-12 mx-auto mb-4 text-gray-500" />
            <p className="text-gray-400">Select a vendor on the map to view details</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default VendorDetailsPanel;
