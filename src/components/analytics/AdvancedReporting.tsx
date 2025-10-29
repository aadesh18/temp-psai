import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { 
  FileText, 
  Download,
  Calendar,
  Filter,
  BarChart3,
  PieChart,
  TrendingUp,
  Table,
  Image,
  FileSpreadsheet,
  Printer,
  Share2,
  Settings,
  Clock,
  Users,
  Target
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ReportTemplate {
  id: string;
  name: string;
  type: 'executive' | 'operational' | 'financial' | 'technical' | 'compliance';
  description: string;
  sections: string[];
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'on-demand';
  recipients: string[];
  format: 'pdf' | 'excel' | 'powerpoint' | 'csv' | 'json';
  lastGenerated?: string;
  isCustom: boolean;
}

const AdvancedReporting: React.FC = () => {
  const { toast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportProgress, setReportProgress] = useState(0);

  const [templates] = useState<ReportTemplate[]>([
    {
      id: '1',
      name: 'Executive Loss Analytics Summary',
      type: 'executive',
      description: 'High-level overview of loss patterns, vendor performance, and cost impact',
      sections: ['Executive Summary', 'Key Metrics', 'Pattern Analysis', 'Recommendations'],
      frequency: 'monthly',
      recipients: ['CEO', 'CFO', 'COO'],
      format: 'pdf',
      lastGenerated: '2024-01-01T10:00:00Z',
      isCustom: false
    },
    {
      id: '2',
      name: 'Operational Pattern Detection Report',
      type: 'operational',
      description: 'Detailed analysis of maintenance patterns and operational efficiency',
      sections: ['Pattern Detection', 'Vendor Analysis', 'Cost Breakdown', 'Action Items'],
      frequency: 'weekly',
      recipients: ['Operations Manager', 'Maintenance Team'],
      format: 'excel',
      lastGenerated: '2024-01-03T08:00:00Z',
      isCustom: false
    },
    {
      id: '3',
      name: 'Financial Impact Analysis',
      type: 'financial',
      description: 'Cost analysis and budget impact from maintenance patterns',
      sections: ['Cost Analysis', 'Budget Impact', 'Savings Opportunities', 'ROI Analysis'],
      frequency: 'monthly',
      recipients: ['Finance Team', 'Budget Managers'],
      format: 'excel',
      lastGenerated: '2024-01-01T09:00:00Z',
      isCustom: false
    },
    {
      id: '4',
      name: 'Technical Performance Dashboard',
      type: 'technical',
      description: 'Technical metrics and system performance analysis',
      sections: ['System Metrics', 'Performance Trends', 'Technical Issues', 'Optimization'],
      frequency: 'daily',
      recipients: ['Technical Team', 'System Administrators'],
      format: 'json',
      isCustom: false
    },
    {
      id: '5',
      name: 'Compliance & Risk Report',
      type: 'compliance',
      description: 'Regulatory compliance status and risk assessment',
      sections: ['Compliance Status', 'Risk Assessment', 'Violations', 'Remediation Plan'],
      frequency: 'quarterly',
      recipients: ['Legal Team', 'Compliance Officers'],
      format: 'pdf',
      lastGenerated: '2024-01-01T11:00:00Z',
      isCustom: false
    }
  ]);

  const [reportingStats] = useState({
    totalReports: 156,
    scheduledReports: 23,
    customReports: 12,
    exportedReports: 89,
    averageGenerationTime: 45
  });

  const generateReport = async (templateId: string) => {
    const template = templates.find(t => t.id === templateId);
    if (!template) return;

    setIsGenerating(true);
    setReportProgress(0);
    
    // Simulate report generation progress
    const progressInterval = setInterval(() => {
      setReportProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setIsGenerating(false);
          toast({
            title: "Report Generated",
            description: `${template.name} has been generated successfully.`
          });
          return 100;
        }
        return prev + 10;
      });
    }, 500);

    toast({
      title: "Generating Report",
      description: `Creating ${template.name}...`
    });
  };

  const exportReport = (format: string) => {
    toast({
      title: "Export Started",
      description: `Exporting report as ${format.toUpperCase()}...`
    });
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'executive': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'operational': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'financial': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'technical': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'compliance': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case 'pdf': return <FileText className="h-4 w-4" />;
      case 'excel': return <FileSpreadsheet className="h-4 w-4" />;
      case 'powerpoint': return <Image className="h-4 w-4" />;
      case 'csv': return <Table className="h-4 w-4" />;
      case 'json': return <Settings className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-primary" />
            Advanced Reporting Engine
          </h3>
          <p className="text-muted-foreground">Comprehensive analytics reports with export capabilities</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button>
            <Settings className="h-4 w-4 mr-2" />
            Custom Report
          </Button>
        </div>
      </div>

      {/* Reporting Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Reports</p>
                <p className="text-2xl font-bold text-foreground">{reportingStats.totalReports}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Scheduled</p>
                <p className="text-2xl font-bold text-foreground">{reportingStats.scheduledReports}</p>
              </div>
              <Calendar className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Custom Reports</p>
                <p className="text-2xl font-bold text-foreground">{reportingStats.customReports}</p>
              </div>
              <Target className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Exported</p>
                <p className="text-2xl font-bold text-foreground">{reportingStats.exportedReports}</p>
              </div>
              <Download className="h-8 w-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-500/10 to-indigo-600/10 border-indigo-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Gen Time</p>
                <p className="text-2xl font-bold text-foreground">{reportingStats.averageGenerationTime}s</p>
              </div>
              <Clock className="h-8 w-8 text-indigo-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Report Generation Progress */}
      {isGenerating && (
        <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-foreground">Generating Report...</h4>
                  <span className="text-sm text-muted-foreground">{reportProgress}%</span>
                </div>
                <Progress value={reportProgress} className="mb-2" />
                <p className="text-sm text-muted-foreground">
                  {reportProgress < 30 ? 'Collecting data...' :
                   reportProgress < 60 ? 'Analyzing patterns...' :
                   reportProgress < 90 ? 'Generating visualizations...' : 'Finalizing report...'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Report Templates */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Report Templates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {templates.map(template => (
              <div key={template.id} className="p-4 bg-accent/20 rounded-lg border">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-1">{template.name}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{template.description}</p>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className={getTypeColor(template.type)}>
                        {template.type}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {template.frequency}
                      </Badge>
                      <div className="flex items-center gap-1">
                        {getFormatIcon(template.format)}
                        <span className="text-xs text-muted-foreground">{template.format.toUpperCase()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <p className="text-xs text-muted-foreground mb-1">Sections:</p>
                  <div className="flex flex-wrap gap-1">
                    {template.sections.slice(0, 3).map((section, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {section}
                      </Badge>
                    ))}
                    {template.sections.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{template.sections.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-xs text-muted-foreground">
                    {template.lastGenerated && (
                      <span>Last: {new Date(template.lastGenerated).toLocaleDateString()}</span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => generateReport(template.id)}
                      disabled={isGenerating}
                    >
                      <Download className="h-4 w-4 mr-1" />
                      Generate
                    </Button>
                    <Button size="sm" variant="outline">
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Export Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Share2 className="h-5 w-5" />
            Quick Export Options
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => exportReport('pdf')} className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Export PDF
            </Button>
            <Button onClick={() => exportReport('excel')} variant="outline" className="flex items-center gap-2">
              <FileSpreadsheet className="h-4 w-4" />
              Export Excel
            </Button>
            <Button onClick={() => exportReport('csv')} variant="outline" className="flex items-center gap-2">
              <Table className="h-4 w-4" />
              Export CSV
            </Button>
            <Button onClick={() => exportReport('json')} variant="outline" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Export JSON
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Printer className="h-4 w-4" />
              Print Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdvancedReporting;