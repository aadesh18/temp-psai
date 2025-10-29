
-- First, let's make sender_id nullable for system-generated communications
ALTER TABLE public.communications ALTER COLUMN sender_id DROP NOT NULL;

-- Now insert sample communications data with nullable sender_id for system messages
INSERT INTO public.communications (
  type,
  title,
  content,
  priority,
  sender_id,
  property_id,
  sent_at,
  created_at
) VALUES
(
  'announcement',
  'Monthly Property Inspection Scheduled',
  'We will be conducting routine property inspections next week. Please ensure your units are accessible.',
  'medium',
  NULL,
  (SELECT id FROM properties LIMIT 1),
  now() - interval '2 hours',
  now() - interval '2 hours'
),
(
  'maintenance_notice', 
  'HVAC System Maintenance',
  'The HVAC system will undergo scheduled maintenance this weekend. Expect temporary service interruptions.',
  'high',
  NULL,
  (SELECT id FROM properties LIMIT 1),
  now() - interval '4 hours',
  now() - interval '4 hours'
),
(
  'emergency_alert',
  'Water Main Break - Building 3',
  'Emergency: Water main break in Building 3. Water service will be restored within 4 hours. Alternative arrangements have been made.',
  'urgent',
  NULL,
  (SELECT id FROM properties LIMIT 1),
  now() - interval '1 hour',
  now() - interval '1 hour'
),
(
  'vendor_update',
  'Landscaping Schedule Update',
  'The landscaping team has rescheduled their visit to Thursday due to weather conditions. Thank you for your patience.',
  'low',
  NULL,
  (SELECT id FROM properties LIMIT 1),
  now() - interval '6 hours',
  now() - interval '6 hours'
);
