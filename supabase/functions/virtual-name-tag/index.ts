import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.7.1'
import { 
  handleCreateSession, 
  handleUpdateLocation, 
  handleVerifySession, 
  handleEndSession,
  type CreateSessionRequest,
  type UpdateLocationRequest,
  type VerifySessionRequest
} from './handlers.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { action, ...payload } = await req.json();
    console.log('Virtual name tag action:', action);

    let result;

    switch (action) {
      case 'create':
        result = await handleCreateSession(supabase, payload as CreateSessionRequest);
        break;
      
      case 'update-location':
        result = await handleUpdateLocation(supabase, payload as UpdateLocationRequest);
        break;
      
      case 'verify':
        result = await handleVerifySession(supabase, payload as VerifySessionRequest);
        break;
      
      case 'end-session':
        result = await handleEndSession(supabase, payload.sessionToken);
        break;
      
      default:
        throw new Error('Invalid action');
    }

    return new Response(
      JSON.stringify(result),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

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
