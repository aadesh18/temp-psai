
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, 
  FileText, 
  Camera, 
  Clock, 
  CheckCircle, 
  Brain,
  Zap,
  Phone,
  Upload,
  Eye,
  DollarSign
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface InsuranceClaimsIntegrationProps {
  emergency: any;
}

const InsuranceClaimsIntegration: React.FC<InsuranceClaimsIntegrationProps> = ({ emergency }) => {
  const { toast } = useToast();
  const [claimStatus, setClaimStatus] = useState({
    number: 'CLM-2024-001847',
    status: 'documentation_complete',
    adjusterAssigned: true,
    adjusterName: 'Sarah Martinez',
    adjusterPhone: '(555) 123-4567',
    appointmentScheduled: '2024-01-16 09:00 AM',
    estimatedValue: '$18,500',
    deductible: '$2,500',
    aiOptimizationScore: 96
  });

  const [documentationProgress] = useState([
    { type: 'Initial Photos', status: 'completed', aiGenerated: true, count: 47 },
    { type: '360° Documentation', status: 'completed', aiGenerated: true, count: 12 },
    { type: 'Damage Assessment', status: 'completed', aiGenerated: true, count: 1 },
    { type: 'Cost Estimates', status: 'completed', aiGenerated: true, count: 3 },
    { type: 'Vendor Quotes', status: 'in-progress', aiGenerated: true, count: 2 },
    { type: 'Maintenance Records', status: 'completed', aiGenerated: false, count: 8 },
    { type: 'Property Plans', status: 'completed', aiGenerated: false, count: 4 },
    { type: 'AI Analysis Report', status: 'completed', aiGenerated: true, count: 1 }
  ]);

  const [processingMetrics] = useState({
    speedImprovement: 89,
    accuracyRate: 97,
    documentationCompleteness: 98,
    adjusterSatisfaction: 94,
    claimApprovalRate: 92
  });

  const handleClaimAction = (action: string) => {
    console.log(`Processing insurance action: ${action}`);
    toast({
      title: "Insurance Action Processed",
      description: `${action} completed automatically by AI Insurance Agent`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'in-progress': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (!emergency) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <Shield className="h-16 w-16 mx-auto mb-4 text-blue-600" />
          <h3 className="text-xl font-semibold mb-2">Zero-Touch Insurance Claims Ready</h3>
          <p className="text-muted-foreground mb-4">
            Revolutionary AI system ready to automatically file and manage insurance claims during emergencies.
          </p>
          <Badge className="bg-blue-100 text-blue-800">
            89% faster claims processing • 97% documentation accuracy
          </Badge>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* AI Insurance Header */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-green-600" />
            Zero-Touch AI Insurance Claims Processing
          </CardTitle>
          <p className="text-green-700">
            Revolutionary automated insurance documentation and claims processing
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-700">↑{processingMetrics.speedImprovement}%</div>
              <div className="text-sm text-gray-600">Processing Speed</div>
              <div className="text-xs text-green-600">vs manual filing</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-700">{processingMetrics.accuracyRate}%</div>
              <div className="text-sm text-gray-600">Documentation Accuracy</div>
              <div className="text-xs text-blue-600">AI generated</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-700">{processingMetrics.documentationCompleteness}%</div>
              <div className="text-sm text-gray-600">Completeness Score</div>
              <div className="text-xs text-purple-600">zero missing docs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-700">{processingMetrics.adjusterSatisfaction}%</div>
              <div className="text-sm text-gray-600">Adjuster Rating</div>
              <div className="text-xs text-orange-600">satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-700">{processingMetrics.claimApprovalRate}%</div>
              <div className="text-sm text-gray-600">Approval Rate</div>
              <div className="text-xs text-indigo-600">AI optimized</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Active Claim Status */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600" />
              Active Insurance Claim - {claimStatus.number}
            </div>
            <Badge className="bg-green-100 text-green-800">
              AI Claim Score: {claimStatus.aiOptimizationScore}/100
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Claim Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Claim Number:</span>
                  <span className="font-medium">{claimStatus.number}</span>
                </div>
                <div className="flex justify-between">
                  <span>Status:</span>
                  <Badge className={getStatusColor(claimStatus.status)}>
                    Documentation Complete
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Value:</span>
                  <span className="font-medium text-green-600">{claimStatus.estimatedValue}</span>
                </div>
                <div className="flex justify-between">
                  <span>Deductible:</span>
                  <span className="font-medium">{claimStatus.deductible}</span>
                </div>
                <div className="flex justify-between">
                  <span>Net Payout:</span>
                  <span className="font-bold text-green-700">$16,000</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Adjuster Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Adjuster Assigned</span>
                </div>
                <div>
                  <span className="font-medium">{claimStatus.adjusterName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-blue-600" />
                  <span>{claimStatus.adjusterPhone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-purple-600" />
                  <span>Appointment: {claimStatus.appointmentScheduled}</span>
                </div>
                <Button 
                  size="sm" 
                  className="w-full mt-2"
                  onClick={() => handleClaimAction('Contact Adjuster')}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Contact Adjuster
                </Button>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">AI Optimization</h4>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-gray-600">Claim Optimization Score</span>
                  <Progress value={claimStatus.aiOptimizationScore} className="h-2 mt-1" />
                  <span className="text-xs text-gray-500">{claimStatus.aiOptimizationScore}/100</span>
                </div>
                <div className="space-y-1 mt-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-600" />
                    <span className="text-xs">Comprehensive documentation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-600" />
                    <span className="text-xs">AI damage analysis included</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-600" />
                    <span className="text-xs">Optimal vendor quotes obtained</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-3 w-3 text-green-600" />
                    <span className="text-xs">Policy coverage maximized</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Auto-Generated Documentation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-purple-600" />
            AI-Generated Documentation Package
          </CardTitle>
          <p className="text-gray-600">
            Comprehensive documentation automatically generated and optimized for insurance approval
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {documentationProgress.map((doc, index) => (
              <Card key={index} className="border border-gray-200">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-50 rounded-lg">
                        {doc.type.includes('Photos') || doc.type.includes('360°') ? 
                          <Camera className="h-4 w-4 text-blue-600" /> : 
                          <FileText className="h-4 w-4 text-blue-600" />
                        }
                      </div>
                      <div>
                        <div className="font-medium text-sm">{doc.type}</div>
                        <div className="text-xs text-gray-600">
                          {doc.count} {doc.count === 1 ? 'document' : 'documents'}
                          {doc.aiGenerated && (
                            <Badge className="ml-2 bg-purple-100 text-purple-800 text-xs">
                              AI Generated
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(doc.status)}>
                        {doc.status === 'completed' ? 'Complete' : 
                         doc.status === 'in-progress' ? 'Processing' : 'Pending'}
                      </Badge>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleClaimAction(`View ${doc.type}`)}
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            <Button 
              className="bg-green-600 hover:bg-green-700"
              onClick={() => handleClaimAction('Submit Complete Package')}
            >
              <Upload className="h-4 w-4 mr-2" />
              Submit to Insurance
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleClaimAction('Generate Report')}
            >
              <FileText className="h-4 w-4 mr-2" />
              Generate PDF Report
            </Button>
            <Button 
              variant="outline"
              onClick={() => handleClaimAction('Preview Package')}
            >
              <Eye className="h-4 w-4 mr-2" />
              Preview Package
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Revolutionary Claims Impact */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-green-600" />
            Revolutionary Claims Processing Impact
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Zero-Touch Automation</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Automatic claim filing within 30 minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>AI-powered damage assessment and documentation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Optimal vendor quotes automatically obtained</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Policy coverage maximization through AI analysis</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>Direct adjuster communication and scheduling</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Impact vs. Traditional Methods</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Claims processing time:</span>
                  <span className="font-bold text-green-600">89% faster</span>
                </div>
                <div className="flex justify-between">
                  <span>Documentation accuracy:</span>
                  <span className="font-bold text-blue-600">97% vs 73%</span>
                </div>
                <div className="flex justify-between">
                  <span>Approval rate improvement:</span>
                  <span className="font-bold text-purple-600">+23%</span>
                </div>
                <div className="flex justify-between">
                  <span>Average payout increase:</span>
                  <span className="font-bold text-orange-600">+18%</span>
                </div>
                <div className="flex justify-between">
                  <span>Manual work eliminated:</span>
                  <span className="font-bold text-red-600">96%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              <span className="font-semibold text-green-800">Financial Impact</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="font-medium">Faster Payouts</div>
                <div className="text-green-600">Average 12 days vs 45 days</div>
              </div>
              <div>
                <div className="font-medium">Higher Settlements</div>
                <div className="text-blue-600">18% increase in approved amounts</div>
              </div>
              <div>
                <div className="font-medium">Reduced Disputes</div>
                <div className="text-purple-600">87% fewer claim disputes</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InsuranceClaimsIntegration;
