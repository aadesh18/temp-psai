
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { 
  Navigation, 
  MapPin, 
  Clock, 
  Phone, 
  Camera, 
  Mic, 
  CheckCircle,
  MessageCircle
} from 'lucide-react';
import { handleNavigate, handleCall, handleMessage } from '../utils/navigation';
import { mockTechnician, mockJobs } from '../data/mockData';

interface TechnicianViewProps {
  isTracking: boolean;
  setIsTracking: (tracking: boolean) => void;
}

const TechnicianView: React.FC<TechnicianViewProps> = ({ isTracking, setIsTracking }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Field Navigator</h2>
          <p className="text-white">Hi {mockTechnician.name}, ready for your day?</p>
        </div>
        <Badge className={`${
          mockTechnician.status === 'en_route' ? 'bg-blue-500' :
          mockTechnician.status === 'working' ? 'bg-green-500' : 'bg-yellow-500'
        } text-white`}>
          {mockTechnician.status.replace('_', ' ')}
        </Badge>
      </div>

      {/* Current Job Card */}
      <Card className="border-l-4 border-l-blue-500">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Current Job {mockTechnician.currentJob}</span>
            <Button 
              size="sm"
              onClick={() => handleNavigate(mockJobs[0].address, mockJobs[0].coordinates)}
            >
              <Navigation className="h-4 w-4 mr-2" />
              Navigate
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span>123 Oak Street, Unit 4B</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>ETA: {mockTechnician.eta}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleCall()}
            >
              <Phone className="h-4 w-4 mr-2" />
              Call Tenant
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

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Button 
          className="h-16 flex-col"
          onClick={() => {
            setIsTracking(!isTracking);
            toast.success(isTracking ? 'GPS tracking stopped' : 'GPS tracking started');
          }}
        >
          <MapPin className="h-6 w-6 mb-1" />
          <span className="text-xs">{isTracking ? 'Stop' : 'Start'} Tracking</span>
        </Button>
        <Button 
          variant="outline" 
          className="h-16 flex-col"
          onClick={() => toast.success('Camera opened for documentation')}
        >
          <Camera className="h-6 w-6 mb-1" />
          <span className="text-xs">Take Photo</span>
        </Button>
        <Button 
          variant="outline" 
          className="h-16 flex-col"
          onClick={() => toast.success('Voice recording started')}
        >
          <Mic className="h-6 w-6 mb-1" />
          <span className="text-xs">Voice Note</span>
        </Button>
        <Button 
          variant="outline" 
          className="h-16 flex-col"
          onClick={() => toast.success('Job marked as complete')}
        >
          <CheckCircle className="h-6 w-6 mb-1" />
          <span className="text-xs">Complete</span>
        </Button>
      </div>

      {/* Today's Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Today's Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockJobs.map((job) => (
              <div key={job.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                <div>
                  <div className="font-medium">{job.id}</div>
                  <div className="text-sm text-muted-foreground">{job.address}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <Badge variant={job.priority === 'high' ? 'destructive' : job.priority === 'medium' ? 'default' : 'secondary'}>
                      {job.priority}
                    </Badge>
                    <div className="text-xs text-muted-foreground mt-1">ETA: {job.eta}</div>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleNavigate(job.address, job.coordinates)}
                  >
                    <Navigation className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TechnicianView;
