
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export const useMapboxToken = () => {
  const [token, setToken] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchToken = async () => {
      try {
        console.log('Fetching Mapbox token from Supabase...');
        
        const { data, error: functionError } = await supabase.functions.invoke('get-mapbox-token');
        
        console.log('Function response:', { data, error: functionError });
        
        if (functionError) {
          console.error('Supabase function error:', functionError);
          setError(`Failed to retrieve Mapbox token: ${functionError.message}`);
          return;
        }

        if (data?.error) {
          console.error('Edge function returned error:', data.error);
          setError(`Server error: ${data.error}`);
          return;
        }

        if (data?.token) {
          // Validate token format (Mapbox tokens start with 'pk.' for public tokens)
          const tokenStr = data.token.trim();
          if (!tokenStr.startsWith('pk.')) {
            console.warn('Token does not appear to be a valid Mapbox public token');
            setError('Invalid Mapbox token format');
            return;
          }
          
          console.log('Successfully retrieved Mapbox token');
          setToken(tokenStr);
        } else {
          console.error('No token in response data:', data);
          setError('Mapbox token not available in response');
        }
      } catch (err) {
        console.error('Error fetching Mapbox token:', err);
        setError(`Network error: ${err instanceof Error ? err.message : 'Unknown error'}`);
      } finally {
        setLoading(false);
      }
    };

    fetchToken();
  }, []);

  return { token, loading, error };
};
