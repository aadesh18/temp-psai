import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Zap, 
  Camera, 
  PenTool, 
  Package,
  Clock,
  MapPin,
  CheckCircle,
  Smartphone,
  Wifi,
  WifiOff
} from 'lucide-react';
import EnhancedFieldInterface from './EnhancedFieldInterface';
import AdvancedCameraInterface from './AdvancedCameraInterface';
import DigitalSignatureCapture from './DigitalSignatureCapture';

interface FieldOperationsHubProps {
  userProfile: {
    role: string;
    vendorshield_company_id: string;
  };
}

const FieldOperationsHub: React.FC<FieldOperationsHubProps> = ({ userProfile }) => {
  const [activeTab, setActiveTab] = useState('field-interface');
  const [selectedJob] = useState('demo-job-123'); // Demo job ID
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Mock job data
  const currentJob = {
    id: 'demo-job-123',
    title: 'HVAC System Maintenance - Unit 4B',
    property: 'Oak Manor Apartments',
    address: '123 Oak Street, Unit 4B',
    priority: 'high',
    customer: 'Jane Smith',
    status: 'in_progress',
    estimatedDuration: '2-3 hours',
    scheduledTime: '10:00 AM - 12:00 PM'
  };

  return (
    <div className="space-y-6">
      {/* Revolutionary Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Enhanced Field Operations</h2>
          <p className="text-white/60">Revolutionary mobile field experience with AI-powered tools</p>
        </div>
        
        <div className="flex items-center gap-4">
          <Badge variant={isOnline ? 'default' : 'destructive'} className="gap-1">
            {isOnline ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
            {isOnline ? 'Online' : 'Offline Mode'}
          </Badge>
          
          <Badge variant="outline" className="border-white/20 text-white">
            <Smartphone className="h-3 w-3 mr-1" />
            Mobile Ready
          </Badge>
        </div>
      </div>

      {/* Current Job Summary */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-400" />
              Current Job Assignment
            </CardTitle>
            <Badge 
              variant="outline" 
              className="border-orange-400 text-orange-400"
            >
              {currentJob.priority.toUpperCase()} PRIORITY
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-white/60 text-sm">Job Title</p>
              <p className="text-white font-medium">{currentJob.title}</p>
            </div>
            <div>
              <p className="text-white/60 text-sm">Property</p>
              <p className="text-white font-medium">{currentJob.property}</p>
            </div>
            <div>
              <p className="text-white/60 text-sm">Customer</p>
              <p className="text-white font-medium">{currentJob.customer}</p>
            </div>
            <div>
              <p className="text-white/60 text-sm">Scheduled Time</p>
              <p className="text-white font-medium">{currentJob.scheduledTime}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 mt-4 p-3 bg-white/5 rounded-lg">
            <MapPin className="h-4 w-4 text-blue-400" />
            <span className="text-white/80 text-sm">{currentJob.address}</span>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Field Operations Interface */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3 bg-white/10 backdrop-blur-md border-white/20 mb-6">
              <TabsTrigger value="field-interface" className="data-[state=active]:bg-white/20">
                <Zap className="h-4 w-4 mr-2" />
                Field Interface
              </TabsTrigger>
              <TabsTrigger value="camera" className="data-[state=active]:bg-white/20">
                <Camera className="h-4 w-4 mr-2" />
                AI Camera
              </TabsTrigger>
              <TabsTrigger value="signature" className="data-[state=active]:bg-white/20">
                <PenTool className="h-4 w-4 mr-2" />
                Digital Signature
              </TabsTrigger>
            </TabsList>

            <TabsContent value="field-interface" className="space-y-6">
              <EnhancedFieldInterface 
                jobId={selectedJob}
                technicianId="demo-tech-456"
                onJobUpdate={(jobData) => {
                  console.log('Job updated:', jobData);
                }}
              />
            </TabsContent>

            <TabsContent value="camera" className="space-y-6">
              <AdvancedCameraInterface 
                jobId={selectedJob}
                onPhotoCapture={(photoData) => {
                  console.log('Photo captured:', photoData);
                }}
              />
            </TabsContent>

            <TabsContent value="signature" className="space-y-6">
              <DigitalSignatureCapture 
                jobId={selectedJob}
                customerName={currentJob.customer}
                onSignatureCapture={(signatureData) => {
                  console.log('Signature captured:', signatureData);
                }}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Revolutionary Features Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <Zap className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
            <h4 className="text-white font-medium mb-1">AI-Powered</h4>
            <p className="text-white/60 text-sm">Intelligent field assistance</p>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <Camera className="h-8 w-8 text-blue-400 mx-auto mb-3" />
            <h4 className="text-white font-medium mb-1">Smart Camera</h4>
            <p className="text-white/60 text-sm">Auto-categorized photos</p>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <Package className="h-8 w-8 text-green-400 mx-auto mb-3" />
            <h4 className="text-white font-medium mb-1">Materials Tracking</h4>
            <p className="text-white/60 text-sm">Real-time usage logging</p>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <PenTool className="h-8 w-8 text-purple-400 mx-auto mb-3" />
            <h4 className="text-white font-medium mb-1">Digital Signatures</h4>
            <p className="text-white/60 text-sm">Secure completion capture</p>
          </CardContent>
        </Card>
      </div>

      {/* System Status */}
      <Card className="bg-green-600/10 border-green-400/30">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-green-400" />
            <div>
              <p className="text-green-200 font-medium">Phase 1D: Enhanced Field Operations</p>
              <p className="text-green-300/80 text-sm">
                Revolutionary mobile field experience with AI-powered photo capture, voice notes, 
                materials tracking, and digital signatures - all with offline capability.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FieldOperationsHub;