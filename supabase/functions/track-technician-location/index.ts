import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface LocationUpdate {
  technician_id: string;
  maintenance_request_id: string;
  latitude: number;
  longitude: number;
  accuracy?: number;
  speed?: number;
  bearing?: number;
  timestamp: string;
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    if (req.method === 'POST') {
      const locationData: LocationUpdate = await req.json();
      
      console.log('Received location update:', locationData);

      // Validate required fields
      if (!locationData.technician_id || !locationData.latitude || !locationData.longitude) {
        throw new Error('Missing required fields: technician_id, latitude, longitude');
      }

      // Insert location update
      const { error: insertError } = await supabase
        .from('technician_locations')
        .insert({
          technician_id: locationData.technician_id,
          maintenance_request_id: locationData.maintenance_request_id,
          latitude: locationData.latitude,
          longitude: locationData.longitude,
          accuracy: locationData.accuracy,
          speed: locationData.speed,
          bearing: locationData.bearing,
          timestamp: locationData.timestamp || new Date().toISOString(),
          is_active: true
        });

      if (insertError) {
        console.error('Error inserting location:', insertError);
        throw insertError;
      }

      // Calculate ETA if maintenance request exists
      if (locationData.maintenance_request_id) {
        const etaResult = await calculateETA(supabase, locationData);
        console.log('ETA calculation result:', etaResult);
      }

      // Check for geofencing alerts
      const alertResult = await checkGeofencing(supabase, locationData);
      console.log('Geofencing check result:', alertResult);

      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Location updated successfully',
          timestamp: new Date().toISOString()
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    if (req.method === 'GET') {
      const url = new URL(req.url);
      const technicianId = url.searchParams.get('technician_id');
      const requestId = url.searchParams.get('request_id');

      if (!technicianId) {
        throw new Error('technician_id parameter is required');
      }

      let query = supabase
        .from('technician_locations')
        .select('*')
        .eq('technician_id', technicianId)
        .eq('is_active', true)
        .order('timestamp', { ascending: false })
        .limit(1);

      if (requestId) {
        query = query.eq('maintenance_request_id', requestId);
      }

      const { data, error } = await query;

      if (error) {
        console.error('Error fetching location:', error);
        throw error;
      }

      return new Response(
        JSON.stringify({ 
          success: true, 
          location: data?.[0] || null 
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    throw new Error('Method not allowed');

  } catch (error) {
    console.error('Function error:', error);
    return new Response(
      JSON.stringify({ 
        error: error.message,
        timestamp: new Date().toISOString()
      }),
      { 
        status: 400, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});

async function calculateETA(supabase: any, locationData: LocationUpdate) {
  try {
    // Get the destination from maintenance request
    const { data: request, error } = await supabase
      .from('maintenance_requests')
      .select(`
        id,
        property:properties(latitude, longitude, address)
      `)
      .eq('id', locationData.maintenance_request_id)
      .single();

    if (error || !request?.property) {
      console.log('No property location found for ETA calculation');
      return null;
    }

    const destination = request.property;
    
    // Calculate distance using Haversine formula
    const distance = calculateDistance(
      locationData.latitude,
      locationData.longitude,
      destination.latitude,
      destination.longitude
    );

    // Estimate travel time (assuming average speed of 30 mph in city)
    const avgSpeedMph = 30;
    const estimatedMinutes = Math.round((distance / avgSpeedMph) * 60);
    const estimatedArrival = new Date(Date.now() + estimatedMinutes * 60000);

    // Update or insert ETA record
    const { error: etaError } = await supabase
      .from('technician_etas')
      .upsert({
        technician_id: locationData.technician_id,
        maintenance_request_id: locationData.maintenance_request_id,
        estimated_arrival: estimatedArrival.toISOString(),
        distance_miles: distance,
        last_updated: new Date().toISOString()
      });

    if (etaError) {
      console.error('Error updating ETA:', etaError);
    }

    // Notify tenant if ETA changed significantly
    await notifyETAUpdate(supabase, locationData.maintenance_request_id, estimatedMinutes);

    return {
      distance_miles: distance,
      estimated_minutes: estimatedMinutes,
      estimated_arrival: estimatedArrival.toISOString()
    };

  } catch (error) {
    console.error('Error calculating ETA:', error);
    return null;
  }
}

async function checkGeofencing(supabase: any, locationData: LocationUpdate) {
  try {
    if (!locationData.maintenance_request_id) return null;

    // Get property location for geofencing
    const { data: request, error } = await supabase
      .from('maintenance_requests')
      .select(`
        id,
        property:properties(latitude, longitude, address)
      `)
      .eq('id', locationData.maintenance_request_id)
      .single();

    if (error || !request?.property) return null;

    const destination = request.property;
    
    // Calculate distance to property
    const distance = calculateDistance(
      locationData.latitude,
      locationData.longitude,
      destination.latitude,
      destination.longitude
    );

    // Check if within arrival geofence (0.1 miles = ~500 feet)
    const arrivalRadius = 0.1;
    
    if (distance <= arrivalRadius) {
      // Check if arrival notification already sent
      const { data: existingAlert } = await supabase
        .from('geofence_alerts')
        .select('id')
        .eq('technician_id', locationData.technician_id)
        .eq('maintenance_request_id', locationData.maintenance_request_id)
        .eq('alert_type', 'arrival')
        .gte('created_at', new Date(Date.now() - 30 * 60000).toISOString()) // Last 30 minutes
        .single();

      if (!existingAlert) {
        // Send arrival notification
        await sendArrivalNotification(supabase, locationData.maintenance_request_id, locationData.technician_id);
        
        // Log the alert
        await supabase
          .from('geofence_alerts')
          .insert({
            technician_id: locationData.technician_id,
            maintenance_request_id: locationData.maintenance_request_id,
            alert_type: 'arrival',
            distance_miles: distance,
            metadata: {
              technician_location: {
                latitude: locationData.latitude,
                longitude: locationData.longitude
              },
              property_location: {
                latitude: destination.latitude,
                longitude: destination.longitude
              }
            }
          });

        return { alert_sent: true, type: 'arrival', distance };
      }
    }

    return { alert_sent: false, distance };

  } catch (error) {
    console.error('Error checking geofencing:', error);
    return null;
  }
}

async function notifyETAUpdate(supabase: any, requestId: string, estimatedMinutes: number) {
  try {
    // Get tenant profile for the request
    const { data: request, error } = await supabase
      .from('maintenance_requests')
      .select(`
        id,
        title,
        tenant_profile_id
      `)
      .eq('id', requestId)
      .single();

    if (error || !request) return;

    // Send notification to tenant
    await supabase
      .from('tenant_communications')
      .insert({
        tenant_profile_id: request.tenant_profile_id,
        sender_type: 'system',
        content: `ETA Update: Your technician is approximately ${estimatedMinutes} minutes away for "${request.title}"`,
        message_type: 'text',
        maintenance_request_id: requestId,
        metadata: {
          type: 'eta_update',
          estimated_minutes: estimatedMinutes
        }
      });

  } catch (error) {
    console.error('Error sending ETA notification:', error);
  }
}

async function sendArrivalNotification(supabase: any, requestId: string, technicianId: string) {
  try {
    // Get request and technician details
    const { data: request, error } = await supabase
      .from('maintenance_requests')
      .select(`
        id,
        title,
        tenant_profile_id
      `)
      .eq('id', requestId)
      .single();

    if (error || !request) return;

    // Send arrival notification
    await supabase
      .from('tenant_communications')
      .insert({
        tenant_profile_id: request.tenant_profile_id,
        sender_type: 'system',
        content: `🚚 Your technician has arrived! They are now at your property for "${request.title}". Please be ready to provide access.`,
        message_type: 'text',
        maintenance_request_id: requestId,
        metadata: {
          type: 'arrival_notification',
          technician_id: technicianId
        }
      });

    console.log('Arrival notification sent for request:', requestId);

  } catch (error) {
    console.error('Error sending arrival notification:', error);
  }
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3959; // Earth's radius in miles
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c;
  return Math.round(distance * 100) / 100; // Round to 2 decimal places
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}