import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { supabase } from '@/integrations/supabase/client';
import { Shield, AlertTriangle, CheckCircle, XCircle, Clock, MapPin, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

interface AuditLogEntry {
  id: string;
  session_id: string;
  property_id: string;
  event_type: string;
  event_data: any;
  user_role: string;
  created_at: string;
}

interface VerificationAttempt {
  id: string;
  session_id: string;
  attempt_type: string;
  is_successful: boolean;
  verification_code_entered: string | null;
  failure_reason: string | null;
  suspicious_activity_flags: any; // JSONB type from Supabase
  created_at: string;
}

const SecurityAuditDashboard: React.FC = () => {
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [verificationAttempts, setVerificationAttempts] = useState<VerificationAttempt[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadAuditData();
    setupRealtimeSubscriptions();
  }, []);

  const loadAuditData = async () => {
    try {
      // Load audit logs
      const { data: logs, error: logsError } = await supabase
        .from('security_session_audit_log')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);

      if (logsError) throw logsError;
      setAuditLogs(logs || []);

      // Load verification attempts
      const { data: attempts, error: attemptsError } = await supabase
        .from('security_verification_attempts')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);

      if (attemptsError) throw attemptsError;
      setVerificationAttempts(attempts || []);

    } catch (error: any) {
      console.error('Error loading audit data:', error);
      toast({
        title: "Error",
        description: "Failed to load security audit data",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const setupRealtimeSubscriptions = () => {
    const auditChannel = supabase
      .channel('security-audit-changes')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'security_session_audit_log'
      }, (payload) => {
        setAuditLogs(prev => [payload.new as AuditLogEntry, ...prev]);
      })
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'security_verification_attempts'
      }, (payload) => {
        setVerificationAttempts(prev => [payload.new as VerificationAttempt, ...prev]);
        
        // Alert on failed attempts
        const attempt = payload.new as VerificationAttempt;
        if (!attempt.is_successful && attempt.suspicious_activity_flags?.length > 0) {
          toast({
            title: "⚠️ Suspicious Activity Detected",
            description: `Failed verification attempt with ${attempt.suspicious_activity_flags.length} security flags`,
            variant: "destructive"
          });
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(auditChannel);
    };
  };

  const getEventIcon = (eventType: string) => {
    switch (eventType) {
      case 'verification_success': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'verification_failed': return <XCircle className="h-4 w-4 text-red-600" />;
      case 'emergency_triggered': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'geofence_entered': return <MapPin className="h-4 w-4 text-blue-600" />;
      default: return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const getEventBadgeVariant = (eventType: string): "default" | "secondary" | "destructive" | "outline" => {
    if (eventType.includes('failed') || eventType.includes('emergency')) return 'destructive';
    if (eventType.includes('success')) return 'default';
    return 'secondary';
  };

  const failedAttempts = verificationAttempts.filter(a => !a.is_successful);
  const suspiciousAttempts = verificationAttempts.filter(a => 
    a.suspicious_activity_flags && a.suspicious_activity_flags.length > 0
  );

  if (loading) {
    return <div className="flex items-center justify-center p-8">Loading security audit data...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Shield className="h-6 w-6 text-primary" />
        <div>
          <h2 className="text-2xl font-bold">Security Audit Dashboard</h2>
          <p className="text-sm text-muted-foreground">
            Monitor all security sessions, verifications, and alerts
          </p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{auditLogs.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Verification Attempts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{verificationAttempts.length}</div>
          </CardContent>
        </Card>

        <Card className="border-red-200 bg-red-50 dark:bg-red-950">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-900 dark:text-red-100">
              Failed Attempts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{failedAttempts.length}</div>
          </CardContent>
        </Card>

        <Card className="border-amber-200 bg-amber-50 dark:bg-amber-950">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-amber-900 dark:text-amber-100">
              Suspicious Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">{suspiciousAttempts.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Logs */}
      <Tabs defaultValue="audit" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
          <TabsTrigger value="verifications">Verifications</TabsTrigger>
          <TabsTrigger value="suspicious">Suspicious Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="audit" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Security Event Log</CardTitle>
              <CardDescription>All security-related events across all properties</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                    <div className="flex items-center gap-3">
                      {getEventIcon(log.event_type)}
                      <div>
                        <Badge variant={getEventBadgeVariant(log.event_type)}>
                          {log.event_type.replace(/_/g, ' ').toUpperCase()}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">
                          {format(new Date(log.created_at), 'MMM d, yyyy h:mm a')}
                        </p>
                      </div>
                    </div>
                    {log.user_role && (
                      <Badge variant="outline">
                        <User className="h-3 w-3 mr-1" />
                        {log.user_role}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Verification Attempts</CardTitle>
              <CardDescription>All technician verification attempts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {verificationAttempts.map((attempt) => (
                  <div key={attempt.id} className={`flex items-center justify-between p-3 border rounded-lg ${
                    !attempt.is_successful ? 'border-red-200 bg-red-50 dark:bg-red-950' : ''
                  }`}>
                    <div className="flex items-center gap-3">
                      {attempt.is_successful ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                      <div>
                        <p className="font-medium">
                          {attempt.attempt_type.replace(/_/g, ' ')}
                        </p>
                        {attempt.failure_reason && (
                          <p className="text-xs text-red-600 mt-1">{attempt.failure_reason}</p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          {format(new Date(attempt.created_at), 'MMM d, yyyy h:mm a')}
                        </p>
                      </div>
                    </div>
                    <Badge variant={attempt.is_successful ? "default" : "destructive"}>
                      {attempt.is_successful ? 'Success' : 'Failed'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="suspicious" className="space-y-4">
          <Card className="border-amber-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
                Suspicious Activity
              </CardTitle>
              <CardDescription>Verification attempts flagged for security review</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {suspiciousAttempts.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No suspicious activity detected
                  </p>
                ) : (
                  suspiciousAttempts.map((attempt) => (
                    <div key={attempt.id} className="p-3 border border-amber-200 bg-amber-50 dark:bg-amber-950 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-amber-600" />
                            <p className="font-medium">Multiple Security Flags</p>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {attempt.suspicious_activity_flags.map((flag, idx) => (
                              <Badge key={idx} variant="destructive" className="text-xs">
                                {flag}
                              </Badge>
                            ))}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(attempt.created_at), 'MMM d, yyyy h:mm a')}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SecurityAuditDashboard;
