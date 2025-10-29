
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

interface PropertyToImport {
  name: string;
  address: string;
  type: string;
  units: number;
}

interface ImportResult {
  total: number;
  successful: number;
  failed: number;
  errors: { row: number; message: string }[];
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { properties } = await req.json();
    
    if (!properties || !Array.isArray(properties)) {
      throw new Error('Invalid properties data');
    }

    console.log('Importing properties:', properties.length);

    // Create Supabase client with service role key for admin operations
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const result: ImportResult = {
      total: properties.length,
      successful: 0,
      failed: 0,
      errors: [],
    };

    // Process properties in batches
    const batchSize = 10;
    for (let i = 0; i < properties.length; i += batchSize) {
      const batch = properties.slice(i, i + batchSize);
      
      // Prepare batch data for insertion
      const propertyData = batch.map((property: PropertyToImport) => ({
        name: property.name,
        address: property.address,
        type: property.type,
        units: property.units || 1,
        status: 'ready',
      }));

      try {
        const { data, error } = await supabase
          .from('properties')
          .insert(propertyData)
          .select();

        if (error) {
          console.error('Batch insert error:', error);
          // Handle individual failures
          for (let j = 0; j < batch.length; j++) {
            result.failed++;
            result.errors.push({
              row: i + j + 1,
              message: error.message,
            });
          }
        } else {
          result.successful += data.length;
          console.log('Successfully inserted batch:', data.length);
        }
      } catch (batchError) {
        console.error('Batch processing error:', batchError);
        for (let j = 0; j < batch.length; j++) {
          result.failed++;
          result.errors.push({
            row: i + j + 1,
            message: 'Failed to process property',
          });
        }
      }
    }

    console.log('Import completed:', result);

    return new Response(
      JSON.stringify(result),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error importing properties:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
