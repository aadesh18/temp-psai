-- Insert sample messages for testing without created_by
INSERT INTO tenant_messages (property_id, type, title, message, priority)
SELECT 
  '550e8400-e29b-41d4-a716-446655440200'::uuid,
  'announcement',
  'Welcome to Your New Home!',
  'Welcome to Sunset Gardens Apartments! We are excited to have you as part of our community. If you need anything, feel free to submit a maintenance request through this app.',
  'medium'
WHERE NOT EXISTS (
  SELECT 1 FROM tenant_messages 
  WHERE property_id = '550e8400-e29b-41d4-a716-446655440200' 
  AND title = 'Welcome to Your New Home!'
);

INSERT INTO tenant_messages (property_id, type, title, message, priority)
SELECT 
  '550e8400-e29b-41d4-a716-446655440200'::uuid,
  'maintenance',
  'Scheduled Maintenance - Pool Area',
  'The pool will be undergoing routine maintenance this Friday from 9 AM to 2 PM. We apologize for any inconvenience.',
  'high'
WHERE NOT EXISTS (
  SELECT 1 FROM tenant_messages 
  WHERE property_id = '550e8400-e29b-41d4-a716-446655440200' 
  AND title = 'Scheduled Maintenance - Pool Area'
);

INSERT INTO tenant_messages (property_id, type, title, message, priority)
SELECT 
  '550e8400-e29b-41d4-a716-446655440200'::uuid,
  'event',
  'Community BBQ This Weekend',
  'Join us this Saturday at 5 PM for a community BBQ by the pool! Meet your neighbors and enjoy some great food. RSVP via the amenities tab.',
  'low'
WHERE NOT EXISTS (
  SELECT 1 FROM tenant_messages 
  WHERE property_id = '550e8400-e29b-41d4-a716-446655440200' 
  AND title = 'Community BBQ This Weekend'
);