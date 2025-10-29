
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Camera, 
  Video, 
  Mic, 
  Star, 
  Clock, 
  CheckCircle, 
  ArrowLeft,
  Smartphone,
  Bot,
  MessageSquare,
  Upload,
  Eye,
  MapPin,
  Shield
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '@/hooks/use-mobile';

const TenantPortal = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [description, setDescription] = useState('');

  const categories = [
    { id: 'plumbing', name: 'Plumbing', icon: '🚰', color: 'bg-blue-500' },
    { id: 'electrical', name: 'Electrical', icon: '⚡', color: 'bg-yellow-500' },
    { id: 'hvac', name: 'HVAC', icon: '❄️', color: 'bg-green-500' },
    { id: 'appliance', name: 'Appliances', icon: '🏠', color: 'bg-purple-500' },
    { id: 'security', name: 'Security', icon: '🔒', color: 'bg-red-500' },
    { id: 'other', name: 'Other', icon: '🔧', color: 'bg-gray-500' }
  ];

  const recentRequests = [
    {
      id: '#1524',
      type: 'Kitchen Faucet Leak',
      status: 'Completed',
      rating: 5,
      date: 'Today, 2:30 PM',
      technician: 'Mike Johnson'
    },
    {
      id: '#1523',
      type: 'AC Not Cooling',
      status: 'In Progress',
      eta: '30 minutes',
      date: 'Today, 10:00 AM',
      technician: 'Sarah Wilson'
    },
    {
      id: '#1522',
      type: 'Light Fixture Repair',
      status: 'Scheduled',
      date: 'Tomorrow, 9:00 AM',
      technician: 'TBD'
    }
  ];

  const troubleshootingSteps = [
    "Check if the water shut-off valve is fully open",
    "Inspect for visible leaks under the sink",
    "Test water pressure in other faucets",
    "Take photos of the issue for our technician"
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Scheduled': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // AI-Assisted Request Creation Component
  const AIAssistedRequestCreation = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-blue-600" />
          AI-Assisted Request Creation
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Category Selection */}
        <div>
          <label className="text-sm font-medium mb-2 block">What type of issue are you experiencing?</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className={`h-16 flex-col gap-1 ${selectedCategory === category.id ? category.color : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="text-lg">{category.icon}</span>
                <span className="text-xs">{category.name}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Smart Description */}
        <div>
          <label className="text-sm font-medium mb-2 block">Describe the issue</label>
          <Textarea
            placeholder="Describe what's happening... Our AI will help categorize and prioritize your request."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-20"
          />
          {description && (
            <div className="mt-2 p-2 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 text-sm text-blue-700">
                <Bot className="h-4 w-4" />
                AI Analysis: This appears to be a medium priority plumbing issue. Estimated resolution time: 2-4 hours.
              </div>
            </div>
          )}
        </div>

        {/* Media Upload */}
        <div>
          <label className="text-sm font-medium mb-2 block">Add photos or videos</label>
          <div className="grid grid-cols-3 gap-3">
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Camera className="h-5 w-5" />
              <span className="text-xs">Photo</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Video className="h-5 w-5" />
              <span className="text-xs">Video</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2">
              <Mic className="h-5 w-5" />
              <span className="text-xs">Voice Note</span>
            </Button>
          </div>
        </div>

        {/* AR Troubleshooting */}
        <Card className="bg-gray-600 border-gray-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Eye className="h-5 w-5 text-white" />
              <span className="font-medium text-white">AR Troubleshooting Assistant</span>
              <Badge className="bg-gray-700 text-white border-gray-500">Beta</Badge>
            </div>
            <p className="text-sm text-white/80 mb-3">
              Try our AI-powered augmented reality tool to diagnose the issue yourself.
            </p>
            <Button size="sm" className="bg-gray-700 hover:bg-gray-800 text-white">
              Launch AR Assistant
            </Button>
          </CardContent>
        </Card>

        <Button className="w-full" size="lg">
          Submit Request
        </Button>
      </CardContent>
    </Card>
  );

  // Live Technician Tracking Component
  const LiveTechnicianTracking = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Live Technician Tracking
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="p-4 bg-gray-600 rounded-lg border border-gray-500">
            <div className="flex items-center gap-3 mb-3">
              <Avatar className="w-12 h-12">
                <AvatarImage src="/lovable-uploads/d1d4c228-d897-465e-a3e6-3f342cfbc957.png" />
                <AvatarFallback className="text-black">JB</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-white">James Braxton</span>
                </div>
                <p className="text-xs text-white/80">En route to your unit</p>
                <p className="text-xs text-green-400">ETA: 25 minutes</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="border-gray-400 text-white hover:bg-gray-500">
                <MessageSquare className="h-4 w-4 mr-1" />
                Message
              </Button>
              <Button 
                size="sm" 
                onClick={() => navigate('/maintenance/virtual-name-tag')}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Shield className="h-4 w-4 mr-1" />
                Verify
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  // Recent Requests Component
  const RecentRequests = () => (
    <Card>
      <CardHeader>
        <CardTitle>Recent Requests</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {recentRequests.map((request, index) => (
          <div key={index} className="border rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-sm">{request.id}</span>
              <Badge className={getStatusColor(request.status)}>
                {request.status}
              </Badge>
            </div>
            <p className="text-sm">{request.type}</p>
            <div className="text-xs text-muted-foreground mt-2">
              {request.date}
            </div>
            {request.status === 'In Progress' && request.eta && (
              <div className="flex items-center gap-1 mt-2 text-xs text-blue-600">
                <Clock className="h-3 w-3" />
                ETA: {request.eta}
              </div>
            )}
            {request.status === 'Completed' && request.rating && (
              <div className="flex items-center gap-1 mt-2">
                {[...Array(request.rating)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 text-yellow-500 fill-current" />
                ))}
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );

  // Satisfaction Score Component
  const SatisfactionScore = () => (
    <Card>
      <CardHeader>
        <CardTitle>Your Satisfaction</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">94%</div>
          <p className="text-sm text-muted-foreground">Average satisfaction rating</p>
          <div className="flex justify-center mt-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  // Self-Service Troubleshooting Component
  const SelfServiceTroubleshooting = () => (
    <Card>
      <CardHeader>
        <CardTitle>Quick Troubleshooting</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Before submitting a request, try these quick fixes:
          </p>
          {troubleshootingSteps.map((step, index) => (
            <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50">
              <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-medium">
                {index + 1}
              </div>
              <span className="text-sm">{step}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="outline" 
            onClick={() => navigate('/maintenance')}
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Hub
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Smartphone className="h-8 w-8" />
              Smart Tenant Portal
            </h1>
            <p className="text-white/80">Advanced maintenance request experience</p>
          </div>
        </div>
      </div>

      {/* Virtual Name Tag Quick Access */}
      <Card className="bg-gradient-to-r from-purple-500 to-blue-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Virtual Name Tag System</h3>
                <p className="text-white/80">Secure technician verification when they arrive</p>
              </div>
            </div>
            <Button 
              variant="secondary" 
              onClick={() => navigate('/maintenance/virtual-name-tag')}
              className="bg-white text-purple-600 hover:bg-white/90"
            >
              Launch Verification
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className={`grid ${isMobile ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-3'} gap-6`}>
        {/* Mobile-optimized layout */}
        {isMobile ? (
          <>
            {/* AI-Assisted Request Creation - First on mobile */}
            <AIAssistedRequestCreation />
            
            {/* Live Technician Tracking - Second on mobile */}
            <LiveTechnicianTracking />
            
            {/* Recent Requests - Third on mobile */}
            <RecentRequests />
            
            {/* Self-Service Troubleshooting - Fourth on mobile */}
            <SelfServiceTroubleshooting />
            
            {/* Satisfaction Score - Last on mobile */}
            <SatisfactionScore />
          </>
        ) : (
          <>
            {/* Desktop layout - main content and sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <AIAssistedRequestCreation />
              <SelfServiceTroubleshooting />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <LiveTechnicianTracking />
              <RecentRequests />
              <SatisfactionScore />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TenantPortal;
