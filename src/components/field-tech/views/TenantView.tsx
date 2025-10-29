
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { 
  Phone, 
  Camera, 
  Users,
  Zap,
  Star,
  Calendar,
  MessageCircle
} from 'lucide-react';
import { handleCall, handleMessage } from '../utils/navigation';

const TenantView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Track Your Technician</h2>
        <p className="text-white">Real-time updates on your maintenance request</p>
      </div>

      {/* Active Request Tracking */}
      <Card className="border-l-4 border-l-green-500">
        <CardHeader>
          <CardTitle>Your Maintenance Request #1523</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="font-medium">Mike Johnson</div>
              <div className="text-sm text-muted-foreground">HVAC Specialist • ProHVAC Solutions</div>
              <div className="flex items-center gap-1 mt-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs">4.9 rating • 127 reviews</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-4 w-4 text-blue-600" />
              <span className="font-medium text-blue-800">En Route</span>
            </div>
            <div className="text-sm text-blue-700">
              Mike is on his way to your location. Estimated arrival: 12 minutes
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleCall()}
            >
              <Phone className="h-4 w-4 mr-2" />
              Call Mike
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleMessage}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Message
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Live Updates Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Live Updates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <div className="font-medium">Mike is en route</div>
                <div className="text-sm text-muted-foreground">2 minutes ago • ETA: 12 minutes</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <div className="font-medium">Mike accepted your request</div>
                <div className="text-sm text-muted-foreground">15 minutes ago</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-gray-300 rounded-full mt-2"></div>
              <div>
                <div className="font-medium">Request submitted</div>
                <div className="text-sm text-muted-foreground">1 hour ago</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Communication Hub */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={() => toast.success('Photo sharing interface opened')}
          >
            <Camera className="h-4 w-4 mr-2" />
            Share Photos with Technician
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={() => toast.success('Rescheduling options opened')}
          >
            <Calendar className="h-4 w-4 mr-2" />
            Reschedule Appointment
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start text-red-600 border-red-200"
            onClick={() => handleCall('911')}
          >
            <Phone className="h-4 w-4 mr-2" />
            Emergency Contact
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default TenantView;
