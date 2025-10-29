
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Download, 
  Send,
  Calendar,
  Award,
  CheckCircle,
  Clock,
  Building,
  Users,
  Printer,
  Mail,
  Share2
} from 'lucide-react';

const ComplianceReports = () => {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);

  const availableReports = [
    {
      id: 'comprehensive',
      title: 'Comprehensive Compliance Package',
      description: 'Complete documentation for insurance submission',
      category: 'Insurance Submission',
      pages: 47,
      lastGenerated: '2024-03-15',
      status: 'ready',
      certifications: ['FEMA Business Ready', 'NFPA Compliant', 'AI Monitored'],
      format: 'PDF'
    },
    {
      id: 'fema-certification',
      title: 'FEMA Business Ready Certificate',
      description: 'Official federal certification documentation',
      category: 'Government Certification',
      pages: 12,
      lastGenerated: '2024-03-10',
      status: 'certified',
      certifications: ['FEMA Business Ready'],
      format: 'PDF'
    },
    {
      id: 'nfpa-compliance',
      title: 'NFPA Standards Compliance Report',
      description: 'Fire protection standards compliance analysis',
      category: 'Fire Safety',
      pages: 23,
      lastGenerated: '2024-03-12',
      status: 'ready',
      certifications: ['NFPA 1', 'NFPA 101', 'NFPA 13', 'NFPA 25'],
      format: 'PDF'
    },
    {
      id: 'risk-assessment',
      title: 'AI Risk Assessment Report',
      description: 'Comprehensive property risk analysis with predictions',
      category: 'Risk Management',
      pages: 31,
      lastGenerated: '2024-03-14',
      status: 'ready',
      certifications: ['AI Verified', 'Predictive Analytics'],
      format: 'PDF'
    },
    {
      id: 'premium-analysis',
      title: 'Insurance Premium Reduction Analysis',
      description: 'Cost-benefit analysis and savings projections',
      category: 'Financial Analysis',
      pages: 18,
      lastGenerated: '2024-03-13',
      status: 'ready',
      certifications: ['ROI Verified', 'Actuarial Approved'],
      format: 'PDF'
    },
    {
      id: 'inspection-summary',
      title: 'Inspection & Maintenance Summary',
      description: 'Complete inspection history and maintenance records',
      category: 'Maintenance Records',
      pages: 28,
      lastGenerated: '2024-03-11',
      status: 'ready',
      certifications: ['Inspection Complete', 'Maintenance Current'],
      format: 'PDF'
    }
  ];

  const reportTemplates = [
    {
      name: 'Insurance Underwriter Package',
      description: 'Tailored for insurance company underwriting review',
      includes: ['Comprehensive Package', 'Risk Assessment', 'Premium Analysis'],
      audience: 'Insurance Companies'
    },
    {
      name: 'Regulatory Compliance Bundle',
      description: 'Government and regulatory compliance documentation',
      includes: ['FEMA Certificate', 'NFPA Report', 'Inspection Summary'],
      audience: 'Regulatory Bodies'
    },
    {
      name: 'Executive Summary Report',
      description: 'High-level overview for senior management',
      includes: ['Key Metrics', 'Compliance Status', 'Cost Savings'],
      audience: 'Executive Leadership'
    },
    {
      name: 'Tenant Communication Package',
      description: 'Safety and compliance information for tenants',
      includes: ['Safety Certifications', 'Emergency Procedures', 'Contact Info'],
      audience: 'Property Tenants'
    }
  ];

  const recentActivity = [
    {
      action: 'Generated Comprehensive Package',
      user: 'Sarah Johnson',
      timestamp: '2 hours ago',
      recipient: 'AIG Insurance',
      status: 'sent'
    },
    {
      action: 'Updated NFPA Compliance Report',
      user: 'Mike Wilson',
      timestamp: '1 day ago',
      recipient: 'Internal Review',
      status: 'completed'
    },
    {
      action: 'Shared Risk Assessment',
      user: 'Lisa Chen',
      timestamp: '3 days ago',
      recipient: 'Zurich North America',
      status: 'delivered'
    },
    {
      action: 'Generated FEMA Certificate',
      user: 'David Kim',
      timestamp: '5 days ago',
      recipient: 'FEMA Database',
      status: 'certified'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'certified':
        return 'bg-green-100 text-green-800';
      case 'ready':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'certified':
        return <Award className="h-4 w-4 text-green-500" />;
      case 'ready':
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      default:
        return <FileText className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <FileText className="h-8 w-8" />
            Compliance Reports & Documentation
          </h1>
          <p className="text-white/80">Automated documentation and certification packages</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-blue-100 text-blue-800">
            6 Reports Ready
          </Badge>
          <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
            <Download className="h-4 w-4 mr-2" />
            Generate Package
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardContent className="p-4 text-center">
            <FileText className="h-6 w-6 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">6</div>
            <div className="text-sm text-muted-foreground">Reports Available</div>
          </CardContent>
        </Card>
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardContent className="p-4 text-center">
            <Award className="h-6 w-6 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">4</div>
            <div className="text-sm text-muted-foreground">Certifications</div>
          </CardContent>
        </Card>
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardContent className="p-4 text-center">
            <Send className="h-6 w-6 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">12</div>
            <div className="text-sm text-muted-foreground">Reports Sent</div>
          </CardContent>
        </Card>
        <Card className="bg-white/95 backdrop-blur-sm">
          <CardContent className="p-4 text-center">
            <CheckCircle className="h-6 w-6 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold">98%</div>
            <div className="text-sm text-muted-foreground">Approval Rate</div>
          </CardContent>
        </Card>
      </div>

      {/* Available Reports */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-600" />
            Available Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableReports.map((report) => (
              <div 
                key={report.id} 
                className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                  selectedReport === report.id ? 'border-blue-500 bg-blue-50' : ''
                }`}
                onClick={() => setSelectedReport(report.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(report.status)}
                    <div>
                      <div className="font-semibold">{report.title}</div>
                      <div className="text-sm text-muted-foreground">{report.category}</div>
                    </div>
                  </div>
                  <Badge className={getStatusColor(report.status)}>
                    {report.status}
                  </Badge>
                </div>
                
                <div className="text-sm text-muted-foreground mb-3">
                  {report.description}
                </div>
                
                <div className="flex flex-wrap gap-1 mb-3">
                  {report.certifications.map((cert, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {cert}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                  <span>{report.pages} pages • {report.format}</span>
                  <span>Updated: {report.lastGenerated}</span>
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Download className="h-3 w-3 mr-1" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    <Send className="h-3 w-3 mr-1" />
                    Share
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Report Templates */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5 text-green-600" />
            Custom Report Templates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reportTemplates.map((template, index) => (
              <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="font-semibold mb-2">{template.name}</div>
                <div className="text-sm text-muted-foreground mb-3">{template.description}</div>
                
                <div className="mb-3">
                  <div className="text-xs font-medium text-muted-foreground mb-1">Includes:</div>
                  <div className="flex flex-wrap gap-1">
                    {template.includes.map((item, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    {template.audience}
                  </div>
                  <Button variant="outline" size="sm">
                    Generate
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-purple-600" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === 'certified' ? 'bg-green-500' :
                    activity.status === 'sent' ? 'bg-blue-500' :
                    activity.status === 'delivered' ? 'bg-purple-500' : 'bg-gray-500'
                  }`} />
                  <div>
                    <div className="font-medium text-sm">{activity.action}</div>
                    <div className="text-xs text-muted-foreground">
                      by {activity.user} • {activity.timestamp}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">{activity.recipient}</div>
                  <Badge className={getStatusColor(activity.status)}>
                    {activity.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <Share2 className="h-5 w-5" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white p-6 h-auto flex-col">
              <Mail className="h-6 w-6 mb-2" />
              <span className="font-semibold">Email to Insurer</span>
              <span className="text-xs opacity-80">Send compliance package</span>
            </Button>
            
            <Button className="bg-green-600 hover:bg-green-700 text-white p-6 h-auto flex-col">
              <Printer className="h-6 w-6 mb-2" />
              <span className="font-semibold">Print Package</span>
              <span className="text-xs opacity-80">Generate physical copies</span>
            </Button>
            
            <Button className="bg-purple-600 hover:bg-purple-700 text-white p-6 h-auto flex-col">
              <Calendar className="h-6 w-6 mb-2" />
              <span className="font-semibold">Schedule Review</span>
              <span className="text-xs opacity-80">Set up compliance meeting</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ComplianceReports;
