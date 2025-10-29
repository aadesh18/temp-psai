import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface MessageParams {
  jobTitle: string;
  propertyName: string;
  delayReason: string;
  newETA: string;
  delayMinutes: number;
  includeApology: boolean;
  offerCompensation: boolean;
  customerName: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const params: MessageParams = await req.json();
    
    let message = `Hi ${params.customerName}! `;
    
    // Add apology if requested
    if (params.includeApology) {
      if (params.delayMinutes > 60) {
        message += `We sincerely apologize for this significant delay. `;
      } else if (params.delayMinutes > 30) {
        message += `We apologize for the inconvenience. `;
      } else {
        message += `We're sorry for the slight delay. `;
      }
    }
    
    // Add delay explanation
    message += `We're running approximately ${params.delayMinutes} minutes behind schedule`;
    
    if (params.delayReason) {
      message += ` due to ${params.delayReason.toLowerCase()}`;
    }
    
    message += `. `;
    
    // Add new ETA
    message += `Your updated arrival time is ${params.newETA}. `;
    
    // Add compensation offer if requested
    if (params.offerCompensation) {
      if (params.delayMinutes > 60) {
        message += `As an apology for this delay, we'll provide a 15% discount on today's service. `;
      } else if (params.delayMinutes > 30) {
        message += `To make up for this inconvenience, we'll provide a service credit for your next visit. `;
      } else {
        message += `We appreciate your patience and will ensure excellent service today. `;
      }
    }
    
    // Add closing based on delay severity
    if (params.delayMinutes > 60) {
      message += `Thank you for your understanding, and we look forward to resolving your ${params.jobTitle.toLowerCase()} quickly and efficiently.`;
    } else if (params.delayMinutes > 30) {
      message += `Thank you for your patience and understanding!`;
    } else {
      message += `We appreciate your patience and will be there shortly!`;
    }
    
    return new Response(
      JSON.stringify({ message }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error generating ETA message:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { 
          "Content-Type": "application/json", 
          ...corsHeaders 
        },
      }
    );
  }
};

serve(handler);