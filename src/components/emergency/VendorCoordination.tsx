
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Users, 
  MapPin, 
  Clock, 
  Phone, 
  Star, 
  Truck,
  Zap,
  Brain,
  CheckCircle,
  AlertTriangle,
  Navigation,
  Timer
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Vendor {
  id: string;
  name: string;
  category: string;
  status: 'dispatched' | 'en-route' | 'on-site' | 'working' | 'completed';
  eta: string;
  distance: string;
  rating: number;
  specialties: string[];
  equipment: string[];
  estimatedCost: string;
  aiOptimizationScore: number;
  responseTime: string;
  availability: 'immediate' | 'within-1h' | 'within-4h';
  emergencyCapable: boolean;
  insurancePreferred: boolean;
}

interface VendorCoordinationProps {
  emergency: any;
}

const VendorCoordination: React.FC<VendorCoordinationProps> = ({ emergency }) => {
  const { toast } = useToast();
  const [vendors, setVendors] = useState<Vendor[]>([
    {
      id: 'v1',
      name: 'Elite Water Restoration',
      category: 'Water Damage',
      status: 'on-site',
      eta: 'Arrived',
      distance: '2.3 mi',
      rating: 4.9,
      specialties: ['Emergency Water Extraction', 'Structural Drying', 'Mold Prevention'],
      equipment: ['Industrial Extractors', 'Dehumidifiers', 'Air Movers', 'Moisture Meters'],
      estimatedCost: '$8,000 - $12,000',
      aiOptimizationScore: 98,
      responseTime: '12 min',
      availability: 'immediate',
      emergencyCapable: true,
      insurancePreferred: true
    },
    {
      id: 'v2',
      name: 'Rapid Response Plumbing',
      category: 'Emergency Plumbing',
      status: 'working',
      eta: 'On-site',
      distance: '1.8 mi',
      rating: 4.7,
      specialties: ['Emergency Shutoffs', 'Pipe Repair', 'Water Line Replacement'],
      equipment: ['Pipe Cameras', 'Hydro Jetters', 'Pipe Cutters', 'Welding Equipment'],
      estimatedCost: '$2,500 - $4,000',
      aiOptimizationScore: 95,
      responseTime: '8 min',
      availability: 'immediate',
      emergencyCapable: true,
      insurancePreferred: true
    },
    {
      id: 'v3',
      name: 'Emergency Electrical Services',
      category: 'Electrical Safety',
      status: 'en-route',
      eta: '6 minutes',
      distance: '3.1 mi',
      rating: 4.8,
      specialties: ['Emergency Power Isolation', 'Safety Inspections', 'Circuit Protection'],
      equipment: ['Digital Multimeters', 'Thermal Cameras', 'Safety Equipment'],
      estimatedCost: '$500 - $1,200',
      aiOptimizationScore: 92,
      responseTime: '15 min',
      availability: 'immediate',
      emergencyCapable: true,
      insurancePreferred: false
    },
    {
      id: 'v4',
      name: 'Advanced Structural Assessment',
      category: 'Structural Engineering',
      status: 'dispatched',
      eta: '35 minutes',
      distance: '8.7 mi',
      rating: 4.6,
      specialties: ['Emergency Assessments', 'Load Analysis', 'Safety Certifications'],
      equipment: ['Laser Measuring', 'Core Sampling', 'Load Testing Equipment'],
      estimatedCost: '$1,500 - $3,000',
      aiOptimizationScore: 89,
      responseTime: '25 min',
      availability: 'within-1h',
      emergencyCapable: true,
      insurancePreferred: true
    }
  ]);

  const [coordinationMetrics, setCoordinationMetrics] = useState({
    totalVendorsManaged: 4,
    averageResponseTime: '12 minutes',
    coordinationEfficiency: 94,
    costOptimization: 45,
    vendorSatisfactionScore: 96
  });

  useEffect(() => {
    // Simulate real-time vendor updates
    const interval = setInterval(() => {
      setVendors(prev => prev.map(vendor => {
        if (vendor.status === 'en-route' && Math.random() > 0.7) {
          return { ...vendor, status: 'on-site', eta: 'Arrived' };
        }
        if (vendor.status === 'dispatched' && Math.random() > 0.8) {
          return { ...vendor, status: 'en-route', eta: `${Math.floor(Math.random() * 15) + 5} minutes` };
        }
        return vendor;
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleVendorAction = (vendorId: string, action: string) => {
    console.log(`AI coordinating ${action} for vendor ${vendorId}`);
    toast({
      title: "Vendor Action Coordinated",
      description: `${action} coordinated automatically by AI Vendor Orchestrator`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'working': return 'bg-blue-100 text-blue-800';
      case 'on-site': return 'bg-purple-100 text-purple-800';
      case 'en-route': return 'bg-yellow-100 text-yellow-800';
      case 'dispatched': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'working': return <Users className="h-4 w-4" />;
      case 'on-site': return <MapPin className="h-4 w-4" />;
      case 'en-route': return <Truck className="h-4 w-4" />;
      case 'dispatched': return <Navigation className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'immediate': return 'text-green-600';
      case 'within-1h': return 'text-yellow-600';
      case 'within-4h': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  if (!emergency) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Brain className="h-16 w-16 mx-auto mb-4 text-blue-600" />
          <h3 className="text-xl font-semibold mb-2">AI Vendor Network Ready</h3>
          <p className="text-muted-foreground mb-4">
            Revolutionary vendor coordination system with 200+ pre-qualified emergency vendors ready for instant dispatch.
          </p>
          <Badge className="bg-blue-100 text-blue-800">
            Zero manual coordination • 94% efficiency improvement
          </Badge>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* AI Coordination Header */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-purple-600" />
            AI Vendor Orchestrator - Smart Emergency Coordination
          </CardTitle>
          <p className="text-purple-700">
            Revolutionizing vendor management with AI-powered selection, dispatch, and coordination
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-700">{coordinationMetrics.totalVendorsManaged}</div>
              <div className="text-sm text-gray-600">Active Vendors</div>
              <div className="text-xs text-purple-600">AI coordinated</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-700">{coordinationMetrics.averageResponseTime}</div>
              <div className="text-sm text-gray-600">Avg Response</div>
              <div className="text-xs text-blue-600">78% improvement</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-700">{coordinationMetrics.coordinationEfficiency}%</div>
              <div className="text-sm text-gray-600">Efficiency</div>
              <div className="text-xs text-green-600">vs manual</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-700">↓{coordinationMetrics.costOptimization}%</div>
              <div className="text-sm text-gray-600">Cost Reduction</div>
              <div className="text-xs text-orange-600">AI optimization</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-700">{coordinationMetrics.vendorSatisfactionScore}%</div>
              <div className="text-sm text-gray-600">Vendor Rating</div>
              <div className="text-xs text-indigo-600">satisfaction</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Vendor Coordination */}
      <div className="grid gap-4">
        {vendors.map((vendor) => (
          <Card key={vendor.id} className="hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(vendor.status)}
                      <h3 className="text-lg font-semibold">{vendor.name}</h3>
                    </div>
                    <Badge className={getStatusColor(vendor.status)}>
                      {vendor.status.replace('-', ' ').toUpperCase()}
                    </Badge>
                    {vendor.emergencyCapable && (
                      <Badge className="bg-red-100 text-red-800">Emergency Certified</Badge>
                    )}
                    {vendor.insurancePreferred && (
                      <Badge className="bg-green-100 text-green-800">Insurance Preferred</Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-medium mb-2">Vendor Details</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-gray-500" />
                          <span>{vendor.distance} away • {vendor.eta}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{vendor.rating}/5.0 rating</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Timer className="h-4 w-4 text-gray-500" />
                          <span className={getAvailabilityColor(vendor.availability)}>
                            {vendor.availability.replace('-', ' ')} availability
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Brain className="h-4 w-4 text-purple-500" />
                          <span>AI Score: {vendor.aiOptimizationScore}/100</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Specialties & Equipment</h4>
                      <div className="space-y-2">
                        <div>
                          <div className="text-sm font-medium text-gray-700">Specialties:</div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {vendor.specialties.map((specialty, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-700">Equipment:</div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {vendor.equipment.slice(0, 3).map((item, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs bg-blue-50">
                                {item}
                              </Badge>
                            ))}
                            {vendor.equipment.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{vendor.equipment.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Cost & Performance</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="font-medium">Estimated Cost:</span>
                          <div className="text-green-600 font-semibold">{vendor.estimatedCost}</div>
                        </div>
                        <div>
                          <span className="font-medium">Response Time:</span>
                          <div className="text-blue-600">{vendor.responseTime}</div>
                        </div>
                        <div className="mt-3">
                          <div className="text-xs text-gray-600 mb-1">AI Optimization Score</div>
                          <Progress value={vendor.aiOptimizationScore} className="h-2" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ml-6 flex flex-col gap-2">
                  <Button 
                    size="sm"
                    onClick={() => handleVendorAction(vendor.id, 'Contact Vendor')}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Contact
                  </Button>
                  
                  <Button 
                    size="sm"
                    variant="outline"
                    onClick={() => handleVendorAction(vendor.id, 'Track Progress')}
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    Track
                  </Button>
                  
                  {vendor.status === 'working' && (
                    <Button 
                      size="sm"
                      variant="outline"
                      onClick={() => handleVendorAction(vendor.id, 'Request Update')}
                    >
                      <Timer className="h-4 w-4 mr-2" />
                      Update
                    </Button>
                  )}
                  
                  <Button 
                    size="sm"
                    variant="outline"
                    onClick={() => handleVendorAction(vendor.id, 'AI Optimize')}
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    AI Optimize
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AI Coordination Insights */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5 text-green-600" />
            AI Coordination Insights & Revolutionary Impact
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Real-time AI Optimizations</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Optimal vendor selection based on 47 factors</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Dynamic route optimization reducing ETA by 23%</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Predictive equipment deployment preventing delays</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Cost optimization through smart vendor matching</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Insurance-preferred vendor prioritization</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">Revolutionary vs. Traditional</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Manual phone calls eliminated:</span>
                  <span className="font-bold text-green-600">100%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Vendor coordination time reduced:</span>
                  <span className="font-bold text-blue-600">↓89%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Cost optimization improvement:</span>
                  <span className="font-bold text-purple-600">↑67%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Response time improvement:</span>
                  <span className="font-bold text-orange-600">↓78%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Documentation errors reduced:</span>
                  <span className="font-bold text-red-600">↓95%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorCoordination;
