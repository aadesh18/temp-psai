
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface PropertyRow {
  name: string;
  address: string;
  type: string;
  units?: number;
  status?: string;
}

interface PropertyPreview {
  id: string;
  name: string;
  address: string;
  type: string;
  units: number;
  status: 'valid' | 'error' | 'warning';
  errors: string[];
  warnings: string[];
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      throw new Error('No file provided');
    }

    console.log('Processing file:', file.name, 'Type:', file.type);

    let rawData: string;
    let rows: string[][];

    if (file.type.includes('csv') || file.name.endsWith('.csv')) {
      // Handle CSV files
      rawData = await file.text();
      rows = parseCSV(rawData);
    } else if (file.type.includes('spreadsheet') || file.name.endsWith('.xlsx') || file.name.endsWith('.xls')) {
      // For Excel files, we'll convert to CSV format for simplicity
      // In a real implementation, you'd use a library like xlsx
      rawData = await file.text();
      rows = parseCSV(rawData);
    } else {
      throw new Error('Unsupported file type. Please use CSV or Excel files.');
    }

    if (rows.length === 0) {
      throw new Error('File appears to be empty');
    }

    // Parse headers and data
    const headers = rows[0].map(h => h.toLowerCase().trim());
    const dataRows = rows.slice(1);

    console.log('Headers found:', headers);
    console.log('Data rows:', dataRows.length);

    // Validate required columns
    const requiredColumns = ['name', 'address', 'type'];
    const missingColumns = requiredColumns.filter(col => !headers.includes(col));
    
    if (missingColumns.length > 0) {
      throw new Error(`Missing required columns: ${missingColumns.join(', ')}`);
    }

    // Process each row
    const properties: PropertyPreview[] = [];
    
    for (let i = 0; i < dataRows.length; i++) {
      const row = dataRows[i];
      const property = processPropertyRow(row, headers, i + 2); // +2 for header row and 0-indexing
      properties.push(property);
    }

    console.log('Processed properties:', properties.length);

    return new Response(
      JSON.stringify({ properties }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error processing bulk upload:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

function parseCSV(csvText: string): string[][] {
  const rows: string[][] = [];
  const lines = csvText.split('\n');
  
  for (const line of lines) {
    if (line.trim()) {
      // Simple CSV parsing - in production, use a proper CSV parser
      const row = line.split(',').map(cell => cell.trim().replace(/^"|"$/g, ''));
      rows.push(row);
    }
  }
  
  return rows;
}

function processPropertyRow(row: string[], headers: string[], rowNumber: number): PropertyPreview {
  const errors: string[] = [];
  const warnings: string[] = [];
  
  // Get column indices
  const nameIndex = headers.indexOf('name');
  const addressIndex = headers.indexOf('address');
  const typeIndex = headers.indexOf('type');
  const unitsIndex = headers.indexOf('units');
  const statusIndex = headers.indexOf('status');

  // Extract values
  const name = row[nameIndex]?.trim() || '';
  const address = row[addressIndex]?.trim() || '';
  const type = row[typeIndex]?.trim().toLowerCase() || '';
  const unitsStr = row[unitsIndex]?.trim() || '1';
  const status = row[statusIndex]?.trim().toLowerCase() || 'ready';

  // Validate name
  if (!name) {
    errors.push('Property name is required');
  }

  // Validate address
  if (!address) {
    errors.push('Property address is required');
  }

  // Validate type
  const validTypes = ['residential', 'commercial', 'industrial', 'mixed'];
  if (!type) {
    errors.push('Property type is required');
  } else if (!validTypes.includes(type)) {
    errors.push(`Invalid property type. Must be one of: ${validTypes.join(', ')}`);
  }

  // Validate units
  let units = 1;
  if (unitsStr) {
    const parsedUnits = parseInt(unitsStr);
    if (isNaN(parsedUnits) || parsedUnits < 1) {
      warnings.push('Invalid units value, defaulting to 1');
    } else {
      units = parsedUnits;
    }
  }

  // Validate status
  const validStatuses = ['ready', 'warning', 'danger'];
  if (status && !validStatuses.includes(status)) {
    warnings.push(`Invalid status value, defaulting to 'ready'`);
  }

  // Determine overall status
  let overallStatus: 'valid' | 'error' | 'warning' = 'valid';
  if (errors.length > 0) {
    overallStatus = 'error';
  } else if (warnings.length > 0) {
    overallStatus = 'warning';
  }

  return {
    id: `row-${rowNumber}`,
    name,
    address,
    type: validTypes.includes(type) ? type : 'residential',
    units,
    status: overallStatus,
    errors,
    warnings,
  };
}
