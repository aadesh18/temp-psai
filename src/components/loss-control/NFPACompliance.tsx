
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Zap, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  FileText, 
  Calendar,
  Shield,
  Flame,
  Eye,
  Settings
} from 'lucide-react';

const NFPACompliance = () => {
  const [overallCompliance] = useState(84);

  const nfpaStandards = [
    {
      code: 'NFPA 1',
      title: 'Fire Code',
      description: 'Comprehensive fire prevention and protection requirements',
      compliance: 92,
      status: 'compliant',
      lastInspection: '2024-01-15',
      nextInspection: '2024-07-15',
      critical: true
    },
    {
      code: 'NFPA 101',
      title: 'Life Safety Code',
      description: 'Egress requirements and life safety provisions',
      compliance: 88,
      status: 'compliant',
      lastInspection: '2024-02-10',
      nextInspection: '2024-08-10',
      critical: true
    },
    {
      code: 'NFPA 13',
      title: 'Sprinkler Systems',
      description: 'Installation of sprinkler systems standards',
      compliance: 96,
      status: 'compliant',
      lastInspection: '2024-01-20',
      nextInspection: '2024-07-20',
      critical: true
    },
    {
      code: 'NFPA 25',
      title: 'Water-Based Fire Protection',
      description: 'Inspection, testing, and maintenance requirements',
      compliance: 78,
      status: 'needs-attention',
      lastInspection: '2023-12-05',
      nextInspection: '2024-06-05',
      critical: true
    },
    {
      code: 'NFPA 72',
      title: 'Fire Alarm Systems',
      description: 'Installation, performance, and maintenance',
      compliance: 85,
      status: 'compliant',
      lastInspection: '2024-02-01',
      nextInspection: '2024-08-01',
      critical: true
    },
    {
      code: 'NFPA 110',
      title: 'Emergency Power Systems',
      description: 'Standby and emergency power systems',
      compliance: 74,
      status: 'needs-attention',
      lastInspection: '2023-11-15',
      nextInspection: '2024-05-15',
      critical: false
    }
  ];

  const upcomingInspections = [
    { standard: 'NFPA 110', date: '2024-05-15', type: 'Emergency Power', priority: 'high' },
    { standard: 'NFPA 25', date: '2024-06-05', type: 'Fire Protection', priority: 'high' },
    { standard: 'NFPA 1', date: '2024-07-15', type: 'Fire Code', priority: 'medium' },
    { standard: 'NFPA 13', date: '2024-07-20', type: 'Sprinkler Systems', priority: 'medium' }
  ];

  const complianceIssues = [
    {
      standard: 'NFPA 25',
      issue: 'Quarterly sprinkler valve inspection overdue',
      severity: 'high',
      impact: 'Insurance compliance risk',
      recommendation: 'Schedule immediate inspection with certified technician'
    },
    {
      standard: 'NFPA 110',
      issue: 'Generator load testing documentation incomplete',
      severity: 'medium',
      impact: 'Certification gap',
      recommendation: 'Complete load testing and update maintenance records'
    },
    {
      standard: 'NFPA 72',
      issue: 'Fire alarm panel battery replacement due',
      severity: 'low',
      impact: 'System reliability',
      recommendation: 'Replace batteries and test system functionality'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliant':
        return 'bg-green-100 text-green-800';
      case 'needs-attention':
        return 'bg-yellow-100 text-yellow-800';
      case 'non-compliant':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'compliant':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'needs-attention':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'non-compliant':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-400" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Flame className="h-8 w-8" />
            NFPA Compliance Matrix
          </h1>
          <p className="text-white/80">National Fire Protection Association standards compliance</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-orange-100 text-orange-800">
            Fire Safety Certified
          </Badge>
          <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white">
            <Eye className="h-4 w-4 mr-2" />
            Schedule Inspection
          </Button>
        </div>
      </div>

      {/* Overall Compliance */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-red-600" />
            Overall NFPA Compliance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Compliance Score</span>
              <span className="text-2xl font-bold text-red-600">{overallCompliance}%</span>
            </div>
            <Progress value={overallCompliance} className="h-3" />
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-bold text-green-600">4</div>
                <div className="text-xs text-muted-foreground">Compliant Standards</div>
              </div>
              <div>
                <div className="text-lg font-bold text-yellow-600">2</div>
                <div className="text-xs text-muted-foreground">Need Attention</div>
              </div>
              <div>
                <div className="text-lg font-bold text-gray-600">6</div>
                <div className="text-xs text-muted-foreground">Total Standards</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* NFPA Standards */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-orange-600" />
            NFPA Standards Compliance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {nfpaStandards.map((standard, index) => (
              <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(standard.status)}
                    <div>
                      <div className="font-semibold flex items-center gap-2">
                        {standard.code} - {standard.title}
                        {standard.critical && (
                          <Badge variant="outline" className="text-xs text-red-600 border-red-200">
                            Critical
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">{standard.description}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-red-600">{standard.compliance}%</div>
                    <Badge className={getStatusColor(standard.status)}>
                      {standard.status.replace('-', ' ')}
                    </Badge>
                  </div>
                </div>
                
                <Progress value={standard.compliance} className="h-2 mb-3" />
                
                <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground">
                  <div>
                    <span className="font-medium">Last Inspection:</span> {standard.lastInspection}
                  </div>
                  <div>
                    <span className="font-medium">Next Due:</span> {standard.nextInspection}
                  </div>
                </div>
                
                <div className="flex justify-end gap-2 mt-3">
                  <Button variant="outline" size="sm">
                    <FileText className="h-3 w-3 mr-1" />
                    View Report
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="h-3 w-3 mr-1" />
                    Manage
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Inspections */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            Upcoming Inspections
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingInspections.map((inspection, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    inspection.priority === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                  }`} />
                  <div>
                    <div className="font-medium">{inspection.standard} - {inspection.type}</div>
                    <div className="text-sm text-muted-foreground">Due: {inspection.date}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={
                    inspection.priority === 'high' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                  }>
                    {inspection.priority} priority
                  </Badge>
                  <Button variant="outline" size="sm">
                    Schedule
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Compliance Issues */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
            Active Compliance Issues
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {complianceIssues.map((issue, index) => (
              <div key={index} className={`p-4 rounded-lg border ${getSeverityColor(issue.severity)}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {issue.standard}
                      </Badge>
                      <Badge className={`text-xs ${
                        issue.severity === 'high' ? 'bg-red-500 text-white' :
                        issue.severity === 'medium' ? 'bg-yellow-500 text-white' :
                        'bg-blue-500 text-white'
                      }`}>
                        {issue.severity} severity
                      </Badge>
                    </div>
                    <div className="font-medium text-sm mb-1">{issue.issue}</div>
                    <div className="text-sm text-muted-foreground mb-2">
                      <span className="font-medium">Impact:</span> {issue.impact}
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Recommendation:</span> {issue.recommendation}
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Resolve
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

export default NFPACompliance;
