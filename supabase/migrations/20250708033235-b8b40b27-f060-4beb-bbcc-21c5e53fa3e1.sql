-- Fix infinite recursion in enhanced_messages RLS policy
DROP POLICY IF EXISTS "Users can view their thread messages" ON public.enhanced_messages;

-- Create a proper RLS policy without recursion
CREATE POLICY "Users can view their thread messages" ON public.enhanced_messages
FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.enhanced_message_threads 
    WHERE enhanced_message_threads.id = enhanced_messages.thread_id 
    AND enhanced_message_threads.created_by = auth.uid()
  )
);

-- First check if tenant profile already exists
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.tenant_profiles 
    WHERE user_id = '550e8400-e29b-41d4-a716-446655440005'
  ) THEN
    -- Create a demo tenant profile for the tenant user
    INSERT INTO public.tenant_profiles (
      id,
      user_id,
      property_id,
      pm_company_id,
      unit_number,
      tenant_code,
      lease_start_date,
      lease_end_date,
      emergency_contacts,
      preferences,
      is_active
    ) VALUES (
      gen_random_uuid(),
      '550e8400-e29b-41d4-a716-446655440005', -- tenant demo user ID
      (SELECT id FROM public.properties LIMIT 1), -- Use first available property
      (SELECT id FROM public.property_management_companies LIMIT 1), -- Use first available PM company
      'DEMO-101',
      'DEMO2025',
      CURRENT_DATE,
      CURRENT_DATE + INTERVAL '1 year',
      '[{"name": "John Emergency", "phone": "+1-555-0199", "relationship": "Emergency Contact"}]'::jsonb,
      '{
        "notifications": true,
        "language": "en",
        "theme": "light"
      }'::jsonb,
      true
    );
  END IF;
END $$;