import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Clock, 
  AlertTriangle,
  MapPin,
  User,
  Phone,
  Home,
  Settings
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { format, differenceInMinutes } from 'date-fns';

interface ActiveSession {
  id: string;
  technician_id: string;
  technician_name: string;
  technician_company: string;
  tenant_name: string;
  property_address: string;
  work_order_number: string;
  verification_code: string;
  is_verified: boolean;
  distance_miles: number | null;
  created_at: string;
  expires_at: string;
  status: 'far' | 'approaching' | 'nearby' | 'verified';
}

const PropertyManagerControlCenter: React.FC = () => {
  const [activeSessions, setActiveSessions] = useState<ActiveSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<ActiveSession | null>(null);
  const [showOverrideDialog, setShowOverrideDialog] = useState(false);
  const [overrideType, setOverrideType] = useState<string>('');
  const [overrideReason, setOverrideReason] = useState('');
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadActiveSessions();
    setupRealtimeSubscriptions();
  }, []);

  const loadActiveSessions = async () => {
    try {
      const { data, error } = await supabase
        .from('virtual_name_tag_sessions')
        .select(`
          *,
          technician:profiles!technician_id(name),
          tenant:tenant_profiles(user_id),
          maintenance_request:maintenance_requests(work_order_number, property_id)
        `)
        .eq('is_verified', false)
        .gt('expires_at', new Date().toISOString())
        .order('created_at', { ascending: false });

      if (error) throw error;

      const sessions = await Promise.all((data || []).map(async (session: any) => {
        // Get additional data
        const [tenantUser, property] = await Promise.all([
          session.tenant?.user_id 
            ? supabase.from('profiles').select('name').eq('id', session.tenant.user_id).single()
            : null,
          session.maintenance_request?.property_id
            ? supabase.from('properties').select('address').eq('id', session.maintenance_request.property_id).single()
            : null
        ]);

        const distanceMiles = session.distance_miles;
        let status: 'far' | 'approaching' | 'nearby' | 'verified' = 'far';
        if (session.is_verified) status = 'verified';
        else if (distanceMiles && distanceMiles < 0.1) status = 'nearby';
        else if (distanceMiles && distanceMiles < 1) status = 'approaching';

        return {
          id: session.id,
          technician_id: session.technician_id,
          technician_name: session.technician?.name || 'Unknown',
          technician_company: 'PropertyShield Vendor',
          tenant_name: tenantUser?.data?.name || 'Unknown',
          property_address: property?.data?.address || 'Unknown',
          work_order_number: session.maintenance_request?.work_order_number || 'N/A',
          verification_code: session.verification_code,
          is_verified: session.is_verified,
          distance_miles: distanceMiles,
          created_at: session.created_at,
          expires_at: session.expires_at,
          status
        };
      }));

      setActiveSessions(sessions);
    } catch (error: any) {
      console.error('Error loading sessions:', error);
      toast({
        title: "Error",
        description: "Failed to load active sessions",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const setupRealtimeSubscriptions = () => {
    const channel = supabase
      .channel('pm-control-center')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'virtual_name_tag_sessions'
      }, () => {
        loadActiveSessions();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const handleManualApproval = async (session: ActiveSession) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // Update session
      await supabase
        .from('virtual_name_tag_sessions')
        .update({
          is_verified: true,
          verification_timestamp: new Date().toISOString(),
          manager_override_by: user.id,
          manager_override_at: new Date().toISOString(),
          manager_override_reason: overrideReason || 'Manual approval by property manager'
        })
        .eq('id', session.id);

      // Log override
      await supabase.from('security_session_overrides').insert({
        session_id: session.id,
        manager_id: user.id,
        override_type: 'manual_approval',
        reason: overrideReason || 'Manual approval granted'
      });

      // Log audit
      await supabase.from('security_session_audit_log').insert({
        session_id: session.id,
        event_type: 'verification_success',
        event_data: { override: true, reason: overrideReason },
        user_id: user.id,
        user_role: 'manager'
      });

      toast({
        title: "✅ Session Approved",
        description: `${session.technician_name} has been granted access`
      });

      setShowOverrideDialog(false);
      setOverrideReason('');
      loadActiveSessions();
    } catch (error: any) {
      console.error('Error approving session:', error);
      toast({
        title: "Error",
        description: "Failed to approve session",
        variant: "destructive"
      });
    }
  };

  const handleEmergencyRevoke = async (session: ActiveSession) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      // Expire session immediately
      await supabase
        .from('virtual_name_tag_sessions')
        .update({
          expires_at: new Date().toISOString(),
          manager_override_by: user.id,
          manager_override_at: new Date().toISOString(),
          manager_override_reason: overrideReason || 'Emergency revocation'
        })
        .eq('id', session.id);

      // Log override
      await supabase.from('security_session_overrides').insert({
        session_id: session.id,
        manager_id: user.id,
        override_type: 'emergency_revoke',
        reason: overrideReason || 'Emergency revocation'
      });

      // Log audit
      await supabase.from('security_session_audit_log').insert({
        session_id: session.id,
        event_type: 'emergency_triggered',
        event_data: { revoked_by_manager: true, reason: overrideReason },
        user_id: user.id,
        user_role: 'manager'
      });

      toast({
        title: "🚨 Session Revoked",
        description: "Access has been immediately terminated",
        variant: "destructive"
      });

      setShowOverrideDialog(false);
      setOverrideReason('');
      loadActiveSessions();
    } catch (error: any) {
      console.error('Error revoking session:', error);
      toast({
        title: "Error",
        description: "Failed to revoke session",
        variant: "destructive"
      });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return <Badge className="bg-green-500">✅ Verified</Badge>;
      case 'nearby':
        return <Badge className="bg-yellow-500">📍 At Door</Badge>;
      case 'approaching':
        return <Badge className="bg-blue-500">🚗 Approaching</Badge>;
      default:
        return <Badge variant="secondary">En Route</Badge>;
    }
  };

  const getTimeRemaining = (expiresAt: string) => {
    const minutes = differenceInMinutes(new Date(expiresAt), new Date());
    if (minutes < 0) return 'Expired';
    if (minutes < 60) return `${minutes}m`;
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
  };

  if (loading) {
    return <div className="flex items-center justify-center p-8">Loading control center...</div>;
  }

  return (
    <>
      <Dialog open={showOverrideDialog} onOpenChange={setShowOverrideDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {overrideType === 'approve' ? '✅ Manual Approval' : '🚨 Emergency Revoke'}
            </DialogTitle>
            <DialogDescription>
              {overrideType === 'approve' 
                ? 'Grant access to this technician manually' 
                : 'Immediately revoke access to this session'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Reason (required)</label>
              <Textarea
                value={overrideReason}
                onChange={(e) => setOverrideReason(e.target.value)}
                placeholder="Enter reason for override..."
                rows={3}
                className="mt-1"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowOverrideDialog(false)}>
              Cancel
            </Button>
            <Button
              variant={overrideType === 'approve' ? 'default' : 'destructive'}
              onClick={() => {
                if (!selectedSession || !overrideReason.trim()) {
                  toast({
                    title: "Error",
                    description: "Please provide a reason",
                    variant: "destructive"
                  });
                  return;
                }
                if (overrideType === 'approve') {
                  handleManualApproval(selectedSession);
                } else {
                  handleEmergencyRevoke(selectedSession);
                }
              }}
            >
              {overrideType === 'approve' ? 'Approve Access' : 'Revoke Access'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <div>
              <h2 className="text-2xl font-bold">Property Manager Control Center</h2>
              <p className="text-sm text-muted-foreground">
                Monitor and manage all active security sessions
              </p>
            </div>
          </div>
          <Badge variant="outline" className="text-lg px-4 py-2">
            {activeSessions.length} Active Sessions
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Active</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeSessions.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Pending Verification</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {activeSessions.filter(s => !s.is_verified).length}
              </div>
            </CardContent>
          </Card>

          <Card className="border-yellow-200 bg-yellow-50 dark:bg-yellow-950">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-yellow-900 dark:text-yellow-100">
                At Door
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">
                {activeSessions.filter(s => s.status === 'nearby').length}
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50 dark:bg-green-950">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-900 dark:text-green-100">
                Verified
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {activeSessions.filter(s => s.is_verified).length}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Active Security Sessions</CardTitle>
            <CardDescription>Real-time oversight of all technician verifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {activeSessions.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Shield className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>No active sessions</p>
                </div>
              ) : (
                activeSessions.map((session) => (
                  <div key={session.id} className="border rounded-lg p-4 space-y-3 hover:bg-muted/50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span className="font-semibold">{session.technician_name}</span>
                          {getStatusBadge(session.status)}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Home className="h-3 w-3" />
                          {session.property_address}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          Started {format(new Date(session.created_at), 'h:mm a')} • 
                          Expires in {getTimeRemaining(session.expires_at)}
                        </div>
                      </div>
                      <div className="text-right space-y-1">
                        <Badge variant="outline">WO: {session.work_order_number}</Badge>
                        {session.distance_miles !== null && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin className="h-3 w-3" />
                            {session.distance_miles.toFixed(2)} mi
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSelectedSession(session);
                          setOverrideType('approve');
                          setShowOverrideDialog(true);
                        }}
                        disabled={session.is_verified}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Manual Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          setSelectedSession(session);
                          setOverrideType('revoke');
                          setShowOverrideDialog(true);
                        }}
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Emergency Revoke
                      </Button>
                      <div className="flex-1" />
                      <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                        {session.verification_code}
                      </code>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default PropertyManagerControlCenter;
