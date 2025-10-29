import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const openAIApiKey = Deno.env.get('OPENAI_API_KEY');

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
    const { job, elapsedTime, jobType } = await req.json();

    if (!job) {
      throw new Error('Job data is required');
    }

    const timeSpent = Math.floor(elapsedTime / 60); // Convert to minutes
    const jobDetails = `
Job: ${job.title}
Property: ${job.propertyName}
Type: ${jobType}
Time Spent: ${timeSpent} minutes
Description: ${job.description}
    `.trim();

    const prompt = `You are an AI assistant helping a maintenance technician complete their job documentation. 
    
Based on the following job information, generate a professional job completion summary that includes:
1. Work performed overview
2. Time spent and efficiency notes
3. Any recommendations or follow-up items
4. Professional completion statement

Job Information:
${jobDetails}

Generate a concise, professional summary (3-4 sentences) that would be suitable for property management and dispatch records. Focus on what was accomplished and any important details about the work performed.`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openAIApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { 
            role: 'system', 
            content: 'You are a professional maintenance documentation assistant. Generate clear, concise job completion summaries for maintenance technicians.'
          },
          { role: 'user', content: prompt }
        ],
        max_tokens: 300,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to generate summary');
    }

    const data = await response.json();
    const summary = data.choices[0].message.content;

    return new Response(JSON.stringify({ summary }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error in generate-job-summary function:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});