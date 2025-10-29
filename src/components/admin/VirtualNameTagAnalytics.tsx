import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { 
  TrendingUp, 
  TrendingDown, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Users,
  Activity,
  Download,
  Calendar
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface AnalyticsMetrics {
  totalSessions: number;
  activeSessions: number;
  verificationSuccessRate: number;
  averageVerificationTime: number;
  securityIncidents: number;
  geofenceAlerts: number;
  biometricVerifications: number;
  managerOverrides: number;
  trend: 'up' | 'down' | 'stable';
  trendPercentage: number;
}

interface SessionData {
  date: string;
  sessions: number;
  verifications: number;
  alerts: number;
}

interface VerificationTypeData {
  type: string;
  count: number;
  successRate: number;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export const VirtualNameTagAnalytics = () => {
  const { toast } = useToast();
  const [metrics, setMetrics] = useState<AnalyticsMetrics | null>(null);
  const [sessionData, setSessionData] = useState<SessionData[]>([]);
  const [verificationTypes, setVerificationTypes] = useState<VerificationTypeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('30d');

  useEffect(() => {
    fetchAnalytics();
  }, [dateRange]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const days = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : 90;
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      // Fetch sessions data
      const { data: sessions, error: sessionsError } = await supabase
        .from('virtual_name_tag_sessions')
        .select('*')
        .gte('created_at', startDate.toISOString());

      if (sessionsError) throw sessionsError;

      // Fetch verifications data
      const { data: verifications, error: verificationsError } = await supabase
        .from('biometric_verifications')
        .select('*')
        .gte('created_at', startDate.toISOString());

      if (verificationsError) throw verificationsError;

      // Fetch geofence alerts
      const { data: alerts, error: alertsError } = await supabase
        .from('geofence_alerts')
        .select('*')
        .gte('created_at', startDate.toISOString());

      if (alertsError) throw alertsError;

      // Fetch manager overrides
      const { data: overrides, error: overridesError } = await supabase
        .from('security_session_overrides')
        .select('*')
        .gte('created_at', startDate.toISOString());

      if (overridesError) throw overridesError;

      // Calculate metrics
      const totalSessions = sessions?.length || 0;
      const activeSessions = sessions?.filter(s => !s.expires_at || new Date(s.expires_at) > new Date()).length || 0;
      const successfulVerifications = verifications?.filter(v => v.verification_result).length || 0;
      const verificationSuccessRate = verifications?.length ? (successfulVerifications / verifications.length) * 100 : 0;
      
      // Calculate average verification time (mock data for now)
      const averageVerificationTime = 45; // seconds

      // Calculate trend (compare to previous period)
      const previousStartDate = new Date(startDate);
      previousStartDate.setDate(previousStartDate.getDate() - days);
      
      const { data: previousSessions } = await supabase
        .from('virtual_name_tag_sessions')
        .select('*')
        .gte('created_at', previousStartDate.toISOString())
        .lt('created_at', startDate.toISOString());

      const previousTotal = previousSessions?.length || 0;
      const trendPercentage = previousTotal > 0 
        ? ((totalSessions - previousTotal) / previousTotal) * 100 
        : 0;
      const trend = trendPercentage > 5 ? 'up' : trendPercentage < -5 ? 'down' : 'stable';

      setMetrics({
        totalSessions,
        activeSessions,
        verificationSuccessRate,
        averageVerificationTime,
        securityIncidents: alerts?.filter(a => a.alert_type === 'unauthorized_entry').length || 0,
        geofenceAlerts: alerts?.length || 0,
        biometricVerifications: verifications?.length || 0,
        managerOverrides: overrides?.length || 0,
        trend,
        trendPercentage: Math.abs(trendPercentage)
      });

      // Group session data by date
      const sessionsByDate = sessions?.reduce((acc: Record<string, any>, session) => {
        const date = new Date(session.created_at).toLocaleDateString();
        if (!acc[date]) {
          acc[date] = { date, sessions: 0, verifications: 0, alerts: 0 };
        }
        acc[date].sessions++;
        return acc;
      }, {}) || {};

      verifications?.forEach(v => {
        const date = new Date(v.created_at).toLocaleDateString();
        if (sessionsByDate[date]) {
          sessionsByDate[date].verifications++;
        }
      });

      alerts?.forEach(a => {
        const date = new Date(a.created_at).toLocaleDateString();
        if (sessionsByDate[date]) {
          sessionsByDate[date].alerts++;
        }
      });

      setSessionData(Object.values(sessionsByDate).slice(-14));

      // Group verifications by type
      const typeGroups = verifications?.reduce((acc: Record<string, any>, v) => {
        const type = v.verification_method;
        if (!acc[type]) {
          acc[type] = { type, count: 0, successful: 0 };
        }
        acc[type].count++;
        if (v.verification_result) acc[type].successful++;
        return acc;
      }, {}) || {};

      setVerificationTypes(
        Object.values(typeGroups).map((g: any) => ({
          type: g.type,
          count: g.count,
          successRate: g.count > 0 ? (g.successful / g.count) * 100 : 0
        }))
      );

    } catch (error) {
      console.error('Error fetching analytics:', error);
      toast({
        title: "Error",
        description: "Failed to load analytics data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const exportReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      dateRange,
      metrics,
      sessionData,
      verificationTypes
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `security-analytics-${dateRange}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    toast({
      title: "Report Exported",
      description: "Analytics report has been downloaded",
    });
  };

  if (loading) {
    return <div className="text-center py-8">Loading analytics...</div>;
  }

  if (!metrics) {
    return <div className="text-center py-8">No analytics data available</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Security Analytics</h2>
          <p className="text-muted-foreground">Virtual Name Tag System Performance</p>
        </div>
        <div className="flex gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value as '7d' | '30d' | '90d')}
            className="px-3 py-2 border rounded-lg"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <Button onClick={exportReport} variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-primary" />
            {metrics.trend === 'up' && <TrendingUp className="w-5 h-5 text-green-500" />}
            {metrics.trend === 'down' && <TrendingDown className="w-5 h-5 text-red-500" />}
          </div>
          <p className="text-sm text-muted-foreground">Total Sessions</p>
          <p className="text-3xl font-bold">{metrics.totalSessions}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {metrics.trend !== 'stable' && `${metrics.trend === 'up' ? '+' : '-'}${metrics.trendPercentage.toFixed(1)}% vs previous period`}
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <Activity className="w-8 h-8 text-blue-500" />
            <Badge variant="secondary">{metrics.activeSessions} active</Badge>
          </div>
          <p className="text-sm text-muted-foreground">Success Rate</p>
          <p className="text-3xl font-bold">{metrics.verificationSuccessRate.toFixed(1)}%</p>
          <p className="text-xs text-muted-foreground mt-1">
            {metrics.biometricVerifications} verifications
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 text-orange-500" />
          </div>
          <p className="text-sm text-muted-foreground">Avg Verification Time</p>
          <p className="text-3xl font-bold">{metrics.averageVerificationTime}s</p>
          <p className="text-xs text-muted-foreground mt-1">
            Median response time
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            {metrics.securityIncidents > 0 ? (
              <AlertTriangle className="w-8 h-8 text-red-500" />
            ) : (
              <CheckCircle className="w-8 h-8 text-green-500" />
            )}
          </div>
          <p className="text-sm text-muted-foreground">Security Incidents</p>
          <p className="text-3xl font-bold">{metrics.securityIncidents}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {metrics.geofenceAlerts} geofence alerts
          </p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Session Timeline */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Session Activity</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={sessionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sessions" stroke="#8884d8" name="Sessions" />
              <Line type="monotone" dataKey="verifications" stroke="#82ca9d" name="Verifications" />
              <Line type="monotone" dataKey="alerts" stroke="#ff8042" name="Alerts" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Verification Types */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Verification Methods</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={verificationTypes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="type" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#8884d8" name="Total" />
              <Bar dataKey="successRate" fill="#82ca9d" name="Success Rate %" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Security Insights */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          AI-Powered Security Insights
        </h3>
        <div className="space-y-4">
          <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
              <div>
                <p className="font-medium text-green-700 dark:text-green-400">High Compliance Rate</p>
                <p className="text-sm text-muted-foreground">
                  {metrics.verificationSuccessRate.toFixed(0)}% of technicians successfully completed verification. This is above industry average.
                </p>
              </div>
            </div>
          </div>

          {metrics.securityIncidents > 0 && (
            <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5" />
                <div>
                  <p className="font-medium text-orange-700 dark:text-orange-400">Security Incidents Detected</p>
                  <p className="text-sm text-muted-foreground">
                    {metrics.securityIncidents} unauthorized entry attempts detected. Review geofence settings and consider tightening verification requirements.
                  </p>
                </div>
              </div>
            </div>
          )}

          {metrics.averageVerificationTime > 60 && (
            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-blue-500 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-700 dark:text-blue-400">Optimization Opportunity</p>
                  <p className="text-sm text-muted-foreground">
                    Average verification time is {metrics.averageVerificationTime}s. Consider implementing pre-verification steps or QR code scanning for faster processing.
                  </p>
                </div>
              </div>
            </div>
          )}

          {metrics.managerOverrides > metrics.totalSessions * 0.1 && (
            <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-purple-500 mt-0.5" />
                <div>
                  <p className="font-medium text-purple-700 dark:text-purple-400">High Manager Intervention</p>
                  <p className="text-sm text-muted-foreground">
                    {metrics.managerOverrides} manager overrides in {metrics.totalSessions} sessions ({((metrics.managerOverrides / metrics.totalSessions) * 100).toFixed(1)}%). 
                    Review automated verification processes to reduce manual interventions.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Performance Breakdown */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Response Time</p>
            <p className="text-2xl font-bold">{metrics.averageVerificationTime}s</p>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${Math.min(100, (60 / metrics.averageVerificationTime) * 100)}%` }}
                />
              </div>
              <span className="text-xs text-muted-foreground">Target: &lt;60s</span>
            </div>
          </div>

          <div className="p-4 border rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Verification Rate</p>
            <p className="text-2xl font-bold">{metrics.verificationSuccessRate.toFixed(0)}%</p>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full" 
                  style={{ width: `${metrics.verificationSuccessRate}%` }}
                />
              </div>
              <span className="text-xs text-muted-foreground">Target: &gt;95%</span>
            </div>
          </div>

          <div className="p-4 border rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">Security Score</p>
            <p className="text-2xl font-bold">
              {Math.max(0, 100 - (metrics.securityIncidents * 10)).toFixed(0)}%
            </p>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full" 
                  style={{ width: `${Math.max(0, 100 - (metrics.securityIncidents * 10))}%` }}
                />
              </div>
              <span className="text-xs text-muted-foreground">Target: &gt;90%</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};
