import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { 
  FileText, 
  Calendar,
  Send,
  Download,
  Clock,
  TrendingUp,
  Users,
  DollarSign,
  BarChart3,
  Mail,
  Eye,
  Settings
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AutomatedReport {
  id: string;
  name: string;
  type: 'pattern_summary' | 'vendor_performance' | 'cost_analysis' | 'executive_dashboard' | 'compliance';
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  recipients: string[];
  lastGenerated?: string;
  nextScheduled: string;
  enabled: boolean;
  format: 'pdf' | 'excel' | 'dashboard';
  metrics: {
    generated: number;
    delivered: number;
    opened: number;
  };
}

const AutomatedReporting: React.FC = () => {
  const { toast } = useToast();
  const [reports, setReports] = useState<AutomatedReport[]>([
    {
      id: '1',
      name: 'Weekly Pattern Analysis Report',
      type: 'pattern_summary',
      frequency: 'weekly',
      recipients: ['manager@company.com', 'operations@company.com'],
      lastGenerated: '2024-01-01T09:00:00Z',
      nextScheduled: '2024-01-08T09:00:00Z',
      enabled: true,
      format: 'pdf',
      metrics: { generated: 52, delivered: 52, opened: 48 }
    },
    {
      id: '2',
      name: 'Monthly Vendor Performance Dashboard',
      type: 'vendor_performance',
      frequency: 'monthly',
      recipients: ['procurement@company.com', 'ceo@company.com'],
      lastGenerated: '2024-01-01T08:00:00Z',
      nextScheduled: '2024-02-01T08:00:00Z',
      enabled: true,
      format: 'dashboard',
      metrics: { generated: 12, delivered: 12, opened: 11 }
    },
    {
      id: '3',
      name: 'Daily Cost Analysis Brief',
      type: 'cost_analysis',
      frequency: 'daily',
      recipients: ['finance@company.com'],
      lastGenerated: '2024-01-04T07:00:00Z',
      nextScheduled: '2024-01-05T07:00:00Z',
      enabled: true,
      format: 'excel',
      metrics: { generated: 365, delivered: 363, opened: 312 }
    },
    {
      id: '4',
      name: 'Executive Summary Report',
      type: 'executive_dashboard',
      frequency: 'weekly',
      recipients: ['ceo@company.com', 'cfo@company.com'],
      lastGenerated: '2024-01-01T10:00:00Z',
      nextScheduled: '2024-01-08T10:00:00Z',
      enabled: true,
      format: 'pdf',
      metrics: { generated: 52, delivered: 52, opened: 52 }
    },
    {
      id: '5',
      name: 'Quarterly Compliance Report',
      type: 'compliance',
      frequency: 'quarterly',
      recipients: ['legal@company.com', 'compliance@company.com'],
      lastGenerated: '2024-01-01T12:00:00Z',
      nextScheduled: '2024-04-01T12:00:00Z',
      enabled: false,
      format: 'pdf',
      metrics: { generated: 4, delivered: 4, opened: 4 }
    }
  ]);

  const [reportingStats, setReportingStats] = useState({
    totalReports: 5,
    activeReports: 4,
    totalGenerated: 485,
    deliveryRate: 99.4,
    openRate: 85.2
  });

  const toggleReport = (reportId: string) => {
    setReports(prev => prev.map(report =>
      report.id === reportId ? { ...report, enabled: !report.enabled } : report
    ));
    
    toast({
      title: "Report Updated",
      description: "Report schedule has been updated successfully."
    });
  };

  const generateNow = async (reportId: string) => {
    const report = reports.find(r => r.id === reportId);
    if (!report) return;

    toast({
      title: "Generating Report",
      description: `Generating ${report.name}...`
    });

    // Simulate report generation
    setTimeout(() => {
      setReports(prev => prev.map(r =>
        r.id === reportId ? { ...r, lastGenerated: new Date().toISOString() } : r
      ));
      
      toast({
        title: "Report Generated",
        description: "Report has been generated and sent successfully."
      });
    }, 3000);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pattern_summary': return <TrendingUp className="h-4 w-4" />;
      case 'vendor_performance': return <Users className="h-4 w-4" />;
      case 'cost_analysis': return <DollarSign className="h-4 w-4" />;
      case 'executive_dashboard': return <BarChart3 className="h-4 w-4" />;
      case 'compliance': return <FileText className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getFrequencyColor = (frequency: string) => {
    switch (frequency) {
      case 'daily': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'weekly': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'monthly': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'quarterly': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  const getFormatBadgeColor = (format: string) => {
    switch (format) {
      case 'pdf': return 'bg-red-500/10 text-red-400';
      case 'excel': return 'bg-green-500/10 text-green-400';
      case 'dashboard': return 'bg-blue-500/10 text-blue-400';
      default: return 'bg-gray-500/10 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            Automated Reporting
          </h3>
          <p className="text-muted-foreground">Scheduled reports and analytics delivery</p>
        </div>
        <Button>
          <Settings className="h-4 w-4 mr-2" />
          New Report
        </Button>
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
                <p className="text-sm text-muted-foreground">Active Reports</p>
                <p className="text-2xl font-bold text-foreground">{reportingStats.activeReports}</p>
              </div>
              <Clock className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Generated</p>
                <p className="text-2xl font-bold text-foreground">{reportingStats.totalGenerated}</p>
              </div>
              <Send className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border-yellow-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Delivery Rate</p>
                <p className="text-2xl font-bold text-foreground">{reportingStats.deliveryRate}%</p>
              </div>
              <Mail className="h-8 w-8 text-yellow-400" />
            </div>
            <Progress value={reportingStats.deliveryRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-indigo-500/10 to-indigo-600/10 border-indigo-500/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Open Rate</p>
                <p className="text-2xl font-bold text-foreground">{reportingStats.openRate}%</p>
              </div>
              <Eye className="h-8 w-8 text-indigo-400" />
            </div>
            <Progress value={reportingStats.openRate} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Scheduled Reports */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Scheduled Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reports.map(report => (
              <div key={report.id} className="flex items-center justify-between p-4 bg-accent/20 rounded-lg border">
                <div className="flex items-center gap-4 flex-1">
                  <div className="p-2 rounded-full bg-accent/50">
                    {getTypeIcon(report.type)}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold text-foreground">{report.name}</h4>
                      <Badge className={getFrequencyColor(report.frequency)}>
                        {report.frequency}
                      </Badge>
                      <Badge variant="outline" className={getFormatBadgeColor(report.format)}>
                        {report.format.toUpperCase()}
                      </Badge>
                      {report.enabled && (
                        <Badge variant="default" className="bg-green-500/10 text-green-400">
                          Active
                        </Badge>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-muted-foreground mb-2">
                      <div>
                        <span className="font-medium">Recipients:</span>
                        <p className="text-xs">{report.recipients.length} people</p>
                      </div>
                      <div>
                        <span className="font-medium">Generated:</span>
                        <p className="text-xs">{report.metrics.generated} times</p>
                      </div>
                      <div>
                        <span className="font-medium">Delivered:</span>
                        <p className="text-xs">{report.metrics.delivered}/{report.metrics.generated}</p>
                      </div>
                      <div>
                        <span className="font-medium">Opened:</span>
                        <p className="text-xs">{Math.round((report.metrics.opened / report.metrics.generated) * 100)}%</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      {report.lastGenerated && (
                        <span>Last: {new Date(report.lastGenerated).toLocaleString()}</span>
                      )}
                      <span>Next: {new Date(report.nextScheduled).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => generateNow(report.id)}
                    disabled={!report.enabled}
                  >
                    <Download className="h-4 w-4 mr-1" />
                    Generate
                  </Button>
                  <Switch
                    checked={report.enabled}
                    onCheckedChange={() => toggleReport(report.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Generated Reports */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Reports
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: 'Daily Cost Analysis Brief', time: '07:00 AM', status: 'delivered', recipients: 3 },
              { name: 'Weekly Pattern Analysis Report', time: '09:00 AM', status: 'delivered', recipients: 2 },
              { name: 'Monthly Vendor Performance Dashboard', time: '08:00 AM', status: 'generating', recipients: 2 },
              { name: 'Executive Summary Report', time: '10:00 AM', status: 'scheduled', recipients: 2 }
            ].map((report, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-accent/30 rounded">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    report.status === 'delivered' ? 'bg-green-400' : 
                    report.status === 'generating' ? 'bg-blue-400' : 'bg-yellow-400'
                  }`} />
                  <div>
                    <p className="text-sm font-medium text-foreground">{report.name}</p>
                    <p className="text-xs text-muted-foreground">{report.time} • {report.recipients} recipients</p>
                  </div>
                </div>
                <Badge variant={
                  report.status === 'delivered' ? 'default' : 
                  report.status === 'generating' ? 'secondary' : 'outline'
                }>
                  {report.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AutomatedReporting;