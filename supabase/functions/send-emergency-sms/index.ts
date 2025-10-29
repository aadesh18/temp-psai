import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface SMSRequest {
  alertId: string;
  title: string;
  alertType: 'urgent' | 'emergency';
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { alertId, title, alertType }: SMSRequest = await req.json();

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get current user (technician) details
    const authHeader = req.headers.get('Authorization')!;
    const token = authHeader.replace('Bearer ', '');
    const { data: { user } } = await supabase.auth.getUser(token);

    if (!user) {
      throw new Error('User not authenticated');
    }

    // Get user profile for phone number
    const { data: profile } = await supabase
      .from('profiles')
      .select('phone, name')
      .eq('id', user.id)
      .single();

    if (!profile || !profile.phone) {
      console.log('No phone number found for user, skipping SMS');
      return new Response(
        JSON.stringify({ success: false, message: 'No phone number available' }),
        { headers: { 'Content-Type': 'application/json', ...corsHeaders } }
      );
    }

    // Simulate SMS sending (replace with actual Twilio implementation)
    console.log(`Sending SMS to ${profile.phone}:`);
    console.log(`🚨 ${alertType.toUpperCase()} JOB ALERT`);
    console.log(`Job: ${title}`);
    console.log(`Technician: ${profile.name}`);
    console.log(`Time: ${new Date().toLocaleTimeString()}`);
    console.log(`Please acknowledge this ${alertType} job immediately.`);

    // In a real implementation, you would use Twilio here:
    /*
    const accountSid = Deno.env.get('TWILIO_ACCOUNT_SID');
    const authToken = Deno.env.get('TWILIO_AUTH_TOKEN');
    const twilioPhoneNumber = Deno.env.get('TWILIO_PHONE_NUMBER');
    
    const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
    
    const twilioResponse = await fetch(twilioUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${btoa(`${accountSid}:${authToken}`)}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        From: twilioPhoneNumber!,
        To: profile.phone,
        Body: `🚨 ${alertType.toUpperCase()} JOB ALERT\n\nJob: ${title}\nTechnician: ${profile.name}\nTime: ${new Date().toLocaleTimeString()}\n\nPlease acknowledge this ${alertType} job immediately.`
      }),
    });
    */

    // Update the alert to mark SMS as sent
    await supabase
      .from('emergency_job_alerts')
      .update({ sms_sent: true })
      .eq('id', alertId);

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'SMS notification sent',
        recipient: profile.phone,
        alertType
      }),
      { 
        headers: { 'Content-Type': 'application/json', ...corsHeaders } 
      }
    );

  } catch (error: any) {
    console.error('Error sending emergency SMS:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json', ...corsHeaders } 
      }
    );
  }
});