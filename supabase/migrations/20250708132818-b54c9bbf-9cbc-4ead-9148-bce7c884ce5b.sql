-- Update existing maintenance requests to use the correct tenant profile ID
UPDATE maintenance_requests 
SET tenant_profile_id = '550e8400-e29b-41d4-a716-446655440300'
WHERE tenant_profile_id IS NULL 
AND request_source = 'tenant_app';