import { SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1'

export interface CreateSessionRequest {
  maintenanceRequestId: string;
  technicianId: string;
  tenantProfileId: string;
  technicianName: string;
  technicianPhotoUrl?: string;
  workOrderNumber: string;
}

export interface UpdateLocationRequest {
  sessionToken: string;
  location: { lat: number; lng: number };
}

export interface VerifySessionRequest {
  sessionToken: string;
  verificationCode: string;
}

export const handleCreateSession = async (supabase: SupabaseClient, requestData: CreateSessionRequest) => {
  console.log('Creating virtual name tag session:', requestData);

  if (!requestData.technicianId || !requestData.maintenanceRequestId || !requestData.tenantProfileId) {
    throw new Error('Missing required fields');
  }

  const sessionToken = generateSecureToken();
  const verificationCode = generateVerificationCode();
  const expiresAt = new Date(Date.now() + 4 * 60 * 60 * 1000);

  const { data: session, error: sessionError } = await supabase
    .from('virtual_name_tag_sessions')
    .insert({
      technician_id: requestData.technicianId,
      maintenance_request_id: requestData.maintenanceRequestId,
      tenant_profile_id: requestData.tenantProfileId,
      session_token: sessionToken,
      verification_code: verificationCode,
      technician_photo_url: requestData.technicianPhotoUrl,
      expires_at: expiresAt.toISOString()
    })
    .select()
    .single();

  if (sessionError) {
    console.error('Error creating session:', sessionError);
    throw sessionError;
  }

  await notifyTenantOfSession(supabase, requestData.tenantProfileId, requestData.technicianName, verificationCode);

  return { 
    success: true, 
    sessionToken,
    verificationCode,
    expiresAt: expiresAt.toISOString()
  };
};

export const handleUpdateLocation = async (supabase: SupabaseClient, requestData: UpdateLocationRequest) => {
  console.log('Updating location for session:', requestData.sessionToken);

  const { data: session, error: sessionError } = await supabase
    .from('virtual_name_tag_sessions')
    .select('*, maintenance_request:maintenance_requests(property_id)')
    .eq('session_token', requestData.sessionToken)
    .gt('expires_at', new Date().toISOString())
    .single();

  if (sessionError || !session) {
    throw new Error('Invalid or expired session');
  }

  const { data: property } = await supabase
    .from('properties')
    .select('latitude, longitude')
    .eq('id', session.maintenance_request.property_id)
    .single();

  let distanceMiles = null;
  if (property && property.latitude && property.longitude) {
    distanceMiles = calculateDistance(
      requestData.location.lat,
      requestData.location.lng,
      property.latitude,
      property.longitude
    );

    console.log('Distance calculated:', distanceMiles, 'miles');

    if (distanceMiles < 0.1) {
      await sendGeofenceAlert(supabase, session, 'arrival', distanceMiles);
    } else if (distanceMiles < 1) {
      await sendGeofenceAlert(supabase, session, 'approaching', distanceMiles);
    }
  }

  await supabase
    .from('virtual_name_tag_sessions')
    .update({
      current_location: requestData.location,
      distance_miles: distanceMiles
    })
    .eq('id', session.id);

  return { success: true, distanceMiles };
};

export const handleVerifySession = async (supabase: SupabaseClient, verifyData: VerifySessionRequest) => {
  console.log('Verifying virtual name tag session');

  const { data: session, error: sessionError } = await supabase
    .from('virtual_name_tag_sessions')
    .select('*')
    .eq('session_token', verifyData.sessionToken)
    .eq('verification_code', verifyData.verificationCode)
    .gt('expires_at', new Date().toISOString())
    .single();

  if (sessionError) {
    console.error('Session verification failed:', sessionError);
    throw new Error('Invalid or expired verification code');
  }

  await supabase
    .from('virtual_name_tag_sessions')
    .update({
      is_verified: true,
      verification_timestamp: new Date().toISOString()
    })
    .eq('id', session.id);

  await supabase
    .from('geofence_alerts')
    .insert({
      technician_id: session.technician_id,
      maintenance_request_id: session.maintenance_request_id,
      alert_type: 'arrival',
      metadata: {
        type: 'virtual_name_tag_verified',
        session_id: session.id,
        verification_timestamp: new Date().toISOString()
      }
    });

  return { success: true, verified: true };
};

export const handleEndSession = async (supabase: SupabaseClient, sessionToken: string) => {
  await supabase
    .from('virtual_name_tag_sessions')
    .update({ expires_at: new Date().toISOString() })
    .eq('session_token', sessionToken);

  return { success: true };
};

function generateSecureToken(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 32; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function generateVerificationCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3959;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

async function sendGeofenceAlert(supabase: SupabaseClient, session: any, alertType: string, distance: number) {
  try {
    const { data: existingAlert } = await supabase
      .from('geofence_alerts')
      .select('id')
      .eq('maintenance_request_id', session.maintenance_request_id)
      .eq('alert_type', alertType)
      .gte('created_at', new Date(Date.now() - 30 * 60 * 1000).toISOString())
      .maybeSingle();

    if (existingAlert) return;

    await supabase.from('geofence_alerts').insert({
      technician_id: session.technician_id,
      maintenance_request_id: session.maintenance_request_id,
      alert_type: alertType,
      distance_miles: distance,
      metadata: { session_id: session.id, type: 'virtual_name_tag' }
    });

    console.log(`Geofence alert sent: ${alertType}`);
  } catch (error) {
    console.error('Error sending geofence alert:', error);
  }
}

async function notifyTenantOfSession(supabase: SupabaseClient, tenantProfileId: string, technicianName: string, verificationCode: string) {
  try {
    await supabase.from('tenant_communications').insert({
      tenant_profile_id: tenantProfileId,
      sender_type: 'system',
      content: `🔐 ${technicianName} is on the way! Your security verification code is: ${verificationCode}`,
      message_type: 'text',
      metadata: {
        type: 'virtual_name_tag_created',
        verification_code: verificationCode
      }
    });

    console.log('Virtual name tag notification sent to tenant');
  } catch (error) {
    console.error('Error sending virtual name tag notification:', error);
  }
}
