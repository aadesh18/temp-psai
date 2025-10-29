import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Video, Phone, Shield, Download } from 'lucide-react';

interface ActiveCall {
  id: string;
  session_id: string;
  started_at: string;
  participants: string[];
  is_recording: boolean;
  tenant_name?: string;
  technician_name?: string;
  property_address?: string;
}

export const VideoVerificationMonitor = () => {
  const { toast } = useToast();
  const [activeCalls, setActiveCalls] = useState<ActiveCall[]>([]);
  const [recordedCalls, setRecordedCalls] = useState<any[]>([]);

  useEffect(() => {
    fetchActiveCalls();
    fetchRecordedCalls();

    // Subscribe to real-time updates
    const channel = supabase
      .channel('video-verification-changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'biometric_verifications',
          filter: 'verification_method=eq.live_photo'
        },
        () => {
          fetchActiveCalls();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchActiveCalls = async () => {
    const { data, error } = await supabase
      .from('biometric_verifications')
      .select(`
        *,
        virtual_name_tag_sessions (
          id,
          technician_name,
          property_address,
          tenant_profile:tenant_profiles (
            full_name
          )
        )
      `)
      .eq('verification_method', 'live_photo')
      .is('verification_result', false)
      .order('created_at', { ascending: false });

    if (!error && data) {
      const calls: ActiveCall[] = data.map((item: any) => ({
        id: item.id,
        session_id: item.session_id,
        started_at: item.created_at,
        participants: [item.verification_metadata?.participant_role || 'unknown'],
        is_recording: item.verification_metadata?.recording_started || false,
        tenant_name: item.virtual_name_tag_sessions?.tenant_profile?.full_name,
        technician_name: item.virtual_name_tag_sessions?.technician_name,
        property_address: item.virtual_name_tag_sessions?.property_address,
      }));
      setActiveCalls(calls);
    }
  };

  const fetchRecordedCalls = async () => {
    const { data, error } = await supabase.storage
      .from('job-photos')
      .list('verification-recordings', {
        limit: 10,
        sortBy: { column: 'created_at', order: 'desc' }
      });

    if (!error && data) {
      setRecordedCalls(data);
    }
  };

  const joinCall = async (sessionId: string) => {
    toast({
      title: "Joining Call",
      description: "Connecting to video verification session...",
    });

    // Log manager joining
    await supabase.from('security_session_overrides').insert({
      session_id: sessionId,
      override_type: 'manual_approval',
      reason: 'Manager joined video verification call',
      metadata: {
        joined_at: new Date().toISOString()
      }
    });
  };

  const downloadRecording = async (fileName: string) => {
    const { data, error } = await supabase.storage
      .from('job-photos')
      .download(`verification-recordings/${fileName}`);

    if (!error && data) {
      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast({
        title: "Download Started",
        description: "Recording is being downloaded",
      });
    } else {
      toast({
        title: "Download Failed",
        description: "Unable to download recording",
        variant: "destructive",
      });
    }
  };

  const formatDuration = (startTime: string) => {
    const diff = Date.now() - new Date(startTime).getTime();
    const seconds = Math.floor(diff / 1000);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Active Calls */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Video className="w-5 h-5 text-primary" />
            Active Video Verifications
          </h3>
          <Badge variant="secondary">{activeCalls.length} active</Badge>
        </div>

        {activeCalls.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Video className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No active video verification calls</p>
          </div>
        ) : (
          <div className="space-y-3">
            {activeCalls.map((call) => (
              <div
                key={call.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="destructive" className="animate-pulse">
                      LIVE
                    </Badge>
                    <span className="font-medium">
                      {call.tenant_name} ↔ {call.technician_name}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {call.property_address}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>Duration: {formatDuration(call.started_at)}</span>
                    {call.is_recording && (
                      <Badge variant="outline" className="text-xs">
                        Recording
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => joinCall(call.session_id)}
                  >
                    <Phone className="w-4 h-4 mr-1" />
                    Join Call
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Recorded Calls */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Recorded Verifications
          </h3>
          <Badge variant="secondary">{recordedCalls.length} recordings</Badge>
        </div>

        {recordedCalls.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Shield className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No recorded verification calls</p>
          </div>
        ) : (
          <div className="space-y-2">
            {recordedCalls.map((recording) => (
              <div
                key={recording.id}
                className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div>
                  <p className="font-medium text-sm">{recording.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(recording.created_at).toLocaleString()}
                  </p>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => downloadRecording(recording.name)}
                >
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
