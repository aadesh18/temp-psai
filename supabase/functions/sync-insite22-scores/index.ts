import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

// =============================================================================
// TYPES & INTERFACES
// =============================================================================

interface PlatformEndpoint {
  id: string;
  name: string;
  type: 'vendor' | 'property_management';
  webhook_url: string;
  api_key?: string;
  is_active: boolean;
}

interface ScoreData {
  overall_score: number;
  trend_direction: string;
  score_date: string;
  jobs_completed_count: number;
  customer_ratings_count: number;
  customer_satisfaction_score: number;
  attendance_rate_score: number;
  service_quality_rating_score: number;
  professionalism_in_communication_score: number;
}

// =============================================================================
// CONFIGURATION
// =============================================================================

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// Demo/fallback endpoints if no configuration exists
const getDefaultEndpoints = (): PlatformEndpoint[] => [
  {
    id: 'vendor_platform',
    name: 'Vendor Management Platform',
    type: 'vendor',
    webhook_url: 'https://vendor-platform.example.com/webhooks/insite22-scores',
    is_active: true
  },
  {
    id: 'property_mgmt',
    name: 'Property Management Platform', 
    type: 'property_management',
    webhook_url: 'https://property-mgmt.example.com/api/vendor-scores',
    is_active: true
  }
];

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

const createScorePayload = (
  vendor_tech_id: string,
  profile: any,
  score_data: ScoreData,
  sync_type: string
) => ({
  vendor_tech_id,
  technician_name: profile?.name || 'Unknown',
  technician_email: profile?.email || '',
  score_data: {
    overall_score: score_data.overall_score,
    trend_direction: score_data.trend_direction,
    score_date: score_data.score_date,
    jobs_completed_count: score_data.jobs_completed_count,
    customer_ratings_count: score_data.customer_ratings_count,
    breakdown: {
      customer_satisfaction_score: score_data.customer_satisfaction_score,
      attendance_rate_score: score_data.attendance_rate_score,
      service_quality_rating_score: score_data.service_quality_rating_score,
      professionalism_in_communication_score: score_data.professionalism_in_communication_score
    }
  },
  sync_type,
  timestamp: new Date().toISOString(),
  source: 'PropertyShield_InSITE22'
});

const customizePayloadForPlatform = (basePayload: any, endpoint: PlatformEndpoint, score_data: ScoreData) => {
  if (endpoint.type === 'vendor') {
    return {
      ...basePayload,
      platform_type: 'vendor_management',
      notification_type: 'score_update'
    };
  } 
  
  if (endpoint.type === 'property_management') {
    return {
      ...basePayload,
      platform_type: 'property_management',
      vendor_performance_summary: {
        overall_rating: score_data.overall_score,
        reliability_score: score_data.attendance_rate_score,
        customer_satisfaction: score_data.customer_satisfaction_score
      }
    };
  }
  
  return basePayload;
};

const createRequestHeaders = (endpoint: PlatformEndpoint): Record<string, string> => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'User-Agent': 'PropertyShield-InSITE22-Sync/1.0'
  };

  if (endpoint.api_key) {
    headers['Authorization'] = `Bearer ${endpoint.api_key}`;
  }

  return headers;
};

const parseResponse = async (response: Response) => {
  const responseText = await response.text();
  try {
    return JSON.parse(responseText);
  } catch {
    return { raw_response: responseText };
  }
};

const redactUrl = (url: string): string => {
  return url.replace(/\/\/[^\/]+/, '//[REDACTED]');
};

// =============================================================================
// CORE SYNC LOGIC
// =============================================================================

const syncToEndpoint = async (endpoint: PlatformEndpoint, payload: any) => {
  try {
    console.log(`Sending score to ${endpoint.name} (${endpoint.type})`);

    const headers = createRequestHeaders(endpoint);
    const customPayload = customizePayloadForPlatform(payload, endpoint, payload.score_data);

    const response = await fetch(endpoint.webhook_url, {
      method: 'POST',
      headers,
      body: JSON.stringify(customPayload)
    });

    const responseData = await parseResponse(response);

    const result = {
      platform: endpoint.name,
      type: endpoint.type,
      status: response.status,
      success: response.ok,
      response: responseData,
      url: redactUrl(endpoint.webhook_url)
    };

    console.log(`${endpoint.name} sync result:`, {
      status: response.status,
      success: response.ok
    });

    return result;
  } catch (error) {
    console.error(`Error syncing to ${endpoint.name}:`, error);
    return {
      platform: endpoint.name,
      type: endpoint.type,
      status: 0,
      success: false,
      error: error.message,
      url: redactUrl(endpoint.webhook_url)
    };
  }
};

const logSyncAttempt = async (supabaseClient: any, syncData: any) => {
  try {
    await supabaseClient
      .from('insite22_sync_logs')
      .insert(syncData);
  } catch (logError) {
    console.error('Error logging sync attempt:', logError);
    // Don't fail the whole operation if logging fails
  }
};

// =============================================================================
// MAIN HANDLER
// =============================================================================

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { vendor_tech_id, score_data, sync_type = 'update' } = await req.json()
    
    if (!vendor_tech_id || !score_data) {
      return new Response(
        JSON.stringify({ error: 'vendor_tech_id and score_data are required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    console.log(`Syncing InSITE22 score for technician ${vendor_tech_id}`)

    // Get technician profile information for context
    const { data: profile, error: profileError } = await supabaseClient
      .from('profiles')
      .select('name, email')
      .eq('id', vendor_tech_id)
      .single()

    if (profileError) {
      console.error('Error fetching profile:', profileError)
    }

    // Get platform endpoints configuration
    const { data: endpoints, error: endpointsError } = await supabaseClient
      .from('platform_integrations')
      .select('*')
      .eq('is_active', true)

    if (endpointsError) {
      console.error('Error fetching platform endpoints:', endpointsError)
      // Continue with demo endpoints if table doesn't exist
    }

    const platformEndpoints = endpoints && endpoints.length > 0 ? endpoints : getDefaultEndpoints()

    // Prepare score payload
    const scorePayload = createScorePayload(vendor_tech_id, profile, score_data, sync_type)

    const syncResults = []

    // Send to each configured platform
    for (const endpoint of platformEndpoints) {
      if (!endpoint.is_active) continue
      
      const result = await syncToEndpoint(endpoint, scorePayload)
      syncResults.push(result)
    }

    // Log sync attempt to database for tracking
    await logSyncAttempt(supabaseClient, {
      vendor_tech_id,
      score_data: scorePayload.score_data,
      sync_results: syncResults,
      platforms_attempted: syncResults.length,
      platforms_successful: syncResults.filter(r => r.success).length,
      created_at: new Date().toISOString()
    })

    const successCount = syncResults.filter(r => r.success).length
    const totalCount = syncResults.length

    return new Response(
      JSON.stringify({
        success: true,
        vendor_tech_id,
        score: score_data.overall_score,
        platforms_synced: `${successCount}/${totalCount}`,
        sync_results: syncResults,
        message: `InSITE22 score synced to ${successCount} out of ${totalCount} platforms`
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )

  } catch (error) {
    console.error('InSITE22 sync error:', error)
    return new Response(
      JSON.stringify({
        error: error.message,
        success: false
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    )
  }
})