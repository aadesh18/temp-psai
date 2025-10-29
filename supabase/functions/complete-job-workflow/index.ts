import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.50.2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { jobId, notes, signature, elapsedTime, voiceNotes } = await req.json();

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    console.log('Completing job workflow for job:', jobId);

    // Update job work session
    const { error: sessionError } = await supabase
      .from('job_work_sessions')
      .update({
        completed_at: new Date().toISOString(),
        status: 'completed',
        customer_signature: signature,
        notes: JSON.stringify([{ 
          content: notes, 
          timestamp: new Date().toISOString(),
          type: 'completion'
        }]),
        time_spent_minutes: Math.floor(elapsedTime / 60),
        updated_at: new Date().toISOString()
      })
      .eq('maintenance_request_id', jobId);

    if (sessionError) {
      console.error('Error updating work session:', sessionError);
      throw new Error('Failed to update work session');
    }

    // Update maintenance request status
    const { error: requestError } = await supabase
      .from('maintenance_requests')
      .update({
        status: 'completed',
        completed_date: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .eq('id', jobId);

    if (requestError) {
      console.error('Error updating maintenance request:', requestError);
      throw new Error('Failed to update maintenance request');
    }

    // Create job completion notification
    const { error: notificationError } = await supabase
      .from('job_notifications')
      .insert({
        maintenance_request_id: jobId,
        recipient_id: 'system', // Will be updated based on property management
        notification_type: 'job_completed',
        title: 'Job Completed',
        message: `Maintenance job has been completed. Time spent: ${Math.floor(elapsedTime / 60)} minutes`,
        metadata: {
          completion_time: new Date().toISOString(),
          time_spent_minutes: Math.floor(elapsedTime / 60),
          voice_notes_count: voiceNotes?.length || 0
        }
      });

    if (notificationError) {
      console.error('Error creating notification:', notificationError);
      // Don't throw error here as job completion is more important
    }

    console.log('Job workflow completed successfully');

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Job completed successfully',
        jobId: jobId
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in complete-job-workflow function:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});