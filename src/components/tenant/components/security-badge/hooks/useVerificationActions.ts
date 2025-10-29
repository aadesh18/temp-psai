import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { SecuritySession } from '../types';

export const useVerificationActions = (
  session: SecuritySession | null,
  setSession: (session: SecuritySession | null) => void,
  tenantProfileId: string
) => {
  const [verifyingCode, setVerifyingCode] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);

  const logVerificationAttempt = async (isSuccessful: boolean, failureReason?: string) => {
    if (!session) return;

    try {
      const suspiciousFlags = [];
      
      if (!isSuccessful) {
        const newFailedCount = failedAttempts + 1;
        setFailedAttempts(newFailedCount);
        
        if (newFailedCount >= 3) {
          suspiciousFlags.push('multiple_failed_attempts');
        }
      }

      await supabase.from('security_verification_attempts').insert({
        session_id: session.id,
        attempt_type: 'code_entry',
        is_successful: isSuccessful,
        failure_reason: failureReason,
        suspicious_activity_flags: suspiciousFlags,
      });

      await supabase.from('security_session_audit_log').insert({
        session_id: session.id,
        property_id: null,
        event_type: isSuccessful ? 'verification_success' : 'verification_failed',
        event_data: { failure_reason: failureReason },
        user_id: (await supabase.auth.getUser()).data.user?.id,
        user_role: 'tenant',
      });

    } catch (error) {
      console.error('Error logging verification attempt:', error);
    }
  };

  const handleVerifyAndAllow = async () => {
    if (!session) return;
    
    setVerifyingCode(true);
    try {
      const { error } = await supabase
        .from('virtual_name_tag_sessions')
        .update({
          is_verified: true,
          verification_timestamp: new Date().toISOString()
        })
        .eq('id', session.id);

      if (error) throw error;

      await logVerificationAttempt(true);

      toast.success('✅ Identity Verified!', {
        description: 'You can safely allow entry'
      });

      if ('vibrate' in navigator) {
        navigator.vibrate([200, 100, 200, 100, 200]);
      }

      setSession(null);
      setFailedAttempts(0);
    } catch (error: any) {
      console.error('Error verifying session:', error);
      await logVerificationAttempt(false, error.message);
      toast.error('Verification failed');
    } finally {
      setVerifyingCode(false);
    }
  };

  const handleRejectVerification = async () => {
    await logVerificationAttempt(false, 'tenant_rejected');
    
    toast.error('Verification Rejected', {
      description: 'The technician has been notified'
    });
  };

  const handleEmergencyAlert = async () => {
    if (!session) return;

    try {
      await supabase.from('enhanced_messages').insert({
        thread_id: session.maintenance_request_id,
        sender_id: tenantProfileId,
        sender_role: 'tenant',
        content: `🚨 EMERGENCY: Tenant activated emergency button during security verification. Session ID: ${session.id}`,
        message_type: 'emergency'
      });

      toast.error('🚨 Emergency alert sent', {
        description: 'Property manager has been notified'
      });

      if (confirm('Call 911?')) {
        window.location.href = 'tel:911';
      }
    } catch (error) {
      console.error('Error sending emergency alert:', error);
    }
  };

  return {
    verifyingCode,
    failedAttempts,
    handleVerifyAndAllow,
    handleRejectVerification,
    handleEmergencyAlert
  };
};
