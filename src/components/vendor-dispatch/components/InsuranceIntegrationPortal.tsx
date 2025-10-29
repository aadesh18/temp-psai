import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MapPin, 
  FileText, 
  Shield,
  Camera,
  Clock,
  CheckCircle,
  AlertTriangle,
  Users,
  DollarSign,
  Filter,
  Eye,
  Download
} from 'lucide-react';

interface InsuranceAdjuster {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  specialization: string[];
  activeClaimsCount: number;
  avgResponseTime: string;
  rating: number;
}

interface ClaimUpdate {
  id: string;
  claimNumber: string;
  propertyName: string;
  vendorName: string;
  updateType: 'photo' | 'progress' | 'completion' | 'estimate';
  content: string;
  timestamp: string;
  adjusterNotified: boolean;
  status: 'pending' | 'reviewed' | 'approved';
}

interface VendorReport {
  id: string;
  vendorName: string;
  jobId: string;
  propertyName: string;
  reportType: 'damage_assessment' | 'repair_progress' | 'completion' | 'cost_estimate';
  summary: string;
  photosCount: number;
  estimatedCost: number;
  completionPercentage: number;
  adjusterReview: boolean;
}

const InsuranceIntegrationPortal: React.FC = () => {
  const [adjusters, setAdjusters] = useState<InsuranceAdjuster[]>([]);
  const [claimUpdates, setClaimUpdates] = useState<ClaimUpdate[]>([]);
  const [vendorReports, setVendorReports] = useState<VendorReport[]>([]);
  const [activeTab, setActiveTab] = useState('adjusters');

  useEffect(() => {
    // Mock insurance adjusters data
    const mockAdjusters: InsuranceAdjuster[] = [
      {
        id: '1',
        name: 'Sarah Mitchell',
        company: 'State Farm Insurance',
        email: 'sarah.mitchell@statefarm.com',
        phone: '+1-555-0123',
        specialization: ['Water Damage', 'Property Claims'],
        activeClaimsCount: 12,
        avgResponseTime: '4.2 hours',
        rating: 4.8
      },
      {
        id: '2',
        name: 'Michael Chen',
        company: 'Allstate Insurance',
        email: 'michael.chen@allstate.com',
        phone: '+1-555-0456',
        specialization: ['Fire Damage', 'Liability Claims'],
        activeClaimsCount: 8,
        avgResponseTime: '3.7 hours',
        rating: 4.9
      },
      {
        id: '3',
        name: 'Jennifer Rodriguez',
        company: 'Progressive Insurance',
        email: 'jennifer.rodriguez@progressive.com',
        phone: '+1-555-0789',
        specialization: ['HVAC Systems', 'Electrical'],
        activeClaimsCount: 15,
        avgResponseTime: '5.1 hours',
        rating: 4.6
      }
    ];

    setAdjusters(mockAdjusters);

    // Mock claim updates
    const mockUpdates: ClaimUpdate[] = [
      {
        id: '1',
        claimNumber: 'CLM-2024-0001',
        propertyName: 'Sunset Gardens Apt 3A',
        vendorName: 'AquaFix Pro Solutions',
        updateType: 'photo',
        content: 'Before/after photos of water damage repair completed',
        timestamp: '10 mins ago',
        adjusterNotified: true,
        status: 'reviewed'
      },
      {
        id: '2',
        claimNumber: 'CLM-2024-0002',
        propertyName: 'Downtown Lofts Unit 5B',
        vendorName: 'Elite HVAC Services',
        updateType: 'progress',
        content: 'HVAC system repair 75% complete, new compressor installed',
        timestamp: '25 mins ago',
        adjusterNotified: false,
        status: 'pending'
      },
      {
        id: '3',
        claimNumber: 'CLM-2024-0003',
        propertyName: 'Harbor View Complex',
        vendorName: 'Guardian Electrical Corp',
        updateType: 'completion',
        content: 'Electrical system upgrade completed, all inspections passed',
        timestamp: '1 hour ago',
        adjusterNotified: true,
        status: 'approved'
      }
    ];

    setClaimUpdates(mockUpdates);

    // Mock vendor reports
    const mockReports: VendorReport[] = [
      {
        id: '1',
        vendorName: 'AquaFix Pro Solutions',
        jobId: 'JOB-2024-0001',
        propertyName: 'Sunset Gardens Apt 3A',
        reportType: 'damage_assessment',
        summary: 'Water damage assessment completed, structural integrity maintained',
        photosCount: 12,
        estimatedCost: 2400,
        completionPercentage: 100,
        adjusterReview: true
      },
      {
        id: '2',
        vendorName: 'Elite HVAC Services',
        jobId: 'JOB-2024-0002',
        propertyName: 'Downtown Lofts Unit 5B',
        reportType: 'repair_progress',
        summary: 'HVAC repair in progress, compressor replacement completed',
        photosCount: 8,
        estimatedCost: 3200,
        completionPercentage: 75,
        adjusterReview: false
      }
    ];

    setVendorReports(mockReports);
  }, []);

  const handleNotifyAdjuster = (updateId: string) => {
    setClaimUpdates(prev => 
      prev.map(update => 
        update.id === updateId 
          ? { ...update, adjusterNotified: true }
          : update
      )
    );
  };

  const handleFilterReports = (adjusterName: string) => {
    console.log('Filtering reports for:', adjusterName);
    // Implementation for filtering reports by adjuster
  };

  const getUpdateTypeIcon = (type: string) => {
    switch (type) {
      case 'photo': return <Camera className="h-4 w-4 text-blue-400" />;
      case 'progress': return <Clock className="h-4 w-4 text-orange-400" />;
      case 'completion': return <CheckCircle className="h-4 w-4 text-green-400" />;
      case 'estimate': return <DollarSign className="h-4 w-4 text-purple-400" />;
      default: return <FileText className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'reviewed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'pending': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Insurance Integration Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-500/10 border-blue-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Users className="h-8 w-8 text-blue-400" />
              <div>
                <p className="text-sm text-blue-300">Active Adjusters</p>
                <p className="text-lg font-bold text-blue-400">{adjusters.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-500/10 border-green-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <FileText className="h-8 w-8 text-green-400" />
              <div>
                <p className="text-sm text-green-300">Pending Updates</p>
                <p className="text-lg font-bold text-green-400">
                  {claimUpdates.filter(u => u.status === 'pending').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-purple-500/10 border-purple-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-purple-400" />
              <div>
                <p className="text-sm text-purple-300">Approved Claims</p>
                <p className="text-lg font-bold text-purple-400">
                  {claimUpdates.filter(u => u.status === 'approved').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-500/10 border-orange-500/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <DollarSign className="h-8 w-8 text-orange-400" />
              <div>
                <p className="text-sm text-orange-300">Total Claims Value</p>
                <p className="text-lg font-bold text-orange-400">
                  ${vendorReports.reduce((sum, r) => sum + r.estimatedCost, 0).toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insurance Integration Tabs */}
      <Card>
        <CardContent className="p-0">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <div className="border-b border-border px-6 pt-6">
              <TabsList className="grid w-full grid-cols-3 bg-gray-800/50">
                <TabsTrigger value="adjusters" className="data-[state=active]:bg-blue-600">
                  <Users className="h-4 w-4 mr-2" />
                  Adjusters
                </TabsTrigger>
                <TabsTrigger value="updates" className="data-[state=active]:bg-green-600">
                  <FileText className="h-4 w-4 mr-2" />
                  Live Updates
                </TabsTrigger>
                <TabsTrigger value="reports" className="data-[state=active]:bg-purple-600">
                  <Shield className="h-4 w-4 mr-2" />
                  Vendor Reports
                </TabsTrigger>
              </TabsList>
            </div>
            
            <div className="p-6">
              <TabsContent value="adjusters" className="mt-0">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Connected Insurance Adjusters</h3>
                    <Button variant="outline">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter by Company
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {adjusters.map((adjuster) => (
                      <Card key={adjuster.id} className="border-l-4 border-l-blue-500">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h4 className="font-semibold">{adjuster.name}</h4>
                              <p className="text-sm text-muted-foreground">{adjuster.company}</p>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-sm font-medium">{adjuster.rating}</span>
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <div
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < Math.floor(adjuster.rating) 
                                        ? 'text-yellow-400' 
                                        : 'text-gray-600'
                                    }`}
                                  >
                                    ★
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-2 mb-4">
                            <div className="flex justify-between">
                              <span className="text-xs text-muted-foreground">Active Claims</span>
                              <span className="text-xs font-medium">{adjuster.activeClaimsCount}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-xs text-muted-foreground">Avg Response</span>
                              <span className="text-xs font-medium">{adjuster.avgResponseTime}</span>
                            </div>
                          </div>
                          
                          <div className="space-y-2 mb-4">
                            <p className="text-xs text-muted-foreground">Specializations:</p>
                            <div className="flex flex-wrap gap-1">
                              {adjuster.specialization.map((spec, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {spec}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <Button 
                            onClick={() => handleFilterReports(adjuster.name)}
                            size="sm" 
                            className="w-full"
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            View Reports
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="updates" className="mt-0">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Real-Time Claim Updates</h3>
                  
                  {claimUpdates.map((update) => (
                    <Card key={update.id} className="border-l-4 border-l-green-500">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex items-start gap-3">
                            {getUpdateTypeIcon(update.updateType)}
                            <div>
                              <h4 className="font-semibold">{update.claimNumber}</h4>
                              <p className="text-sm text-muted-foreground">
                                {update.propertyName} • {update.vendorName}
                              </p>
                              <p className="text-sm mt-1">{update.content}</p>
                              <p className="text-xs text-muted-foreground mt-2">{update.timestamp}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Badge className={getStatusColor(update.status)}>
                              {update.status}
                            </Badge>
                            {!update.adjusterNotified && (
                              <Button
                                onClick={() => handleNotifyAdjuster(update.id)}
                                size="sm"
                                variant="outline"
                              >
                                Notify Adjuster
                              </Button>
                            )}
                            {update.adjusterNotified && (
                              <Badge variant="outline" className="text-green-400 border-green-400">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Notified
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="reports" className="mt-0">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Filtered Vendor Reports</h3>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export All
                    </Button>
                  </div>
                  
                  {vendorReports.map((report) => (
                    <Card key={report.id} className="border-l-4 border-l-purple-500">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-semibold">{report.vendorName}</h4>
                            <p className="text-sm text-muted-foreground">
                              {report.propertyName} • Job ID: {report.jobId}
                            </p>
                            <Badge variant="outline" className="mt-1 capitalize">
                              {report.reportType.replace('_', ' ')}
                            </Badge>
                          </div>
                          
                          <div className="text-right">
                            <p className="text-lg font-semibold">${report.estimatedCost.toLocaleString()}</p>
                            <p className="text-sm text-muted-foreground">{report.completionPercentage}% complete</p>
                          </div>
                        </div>
                        
                        <p className="text-sm mb-4">{report.summary}</p>
                        
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-4">
                            <span className="text-sm flex items-center gap-1">
                              <Camera className="h-4 w-4" />
                              {report.photosCount} photos
                            </span>
                            {report.adjusterReview && (
                              <Badge variant="outline" className="text-green-400 border-green-400">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Adjuster Reviewed
                              </Badge>
                            )}
                          </div>
                          
                          <Button size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Report
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default InsuranceIntegrationPortal;