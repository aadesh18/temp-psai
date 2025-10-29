-- Insert sample properties first
INSERT INTO public.properties (id, name, address, type, units, status) VALUES 
('550e8400-e29b-41d4-a716-446655440000', 'Sunset Apartments', '123 Main St, Anytown, ST 12345', 'residential', 24, 'ready'),
('550e8400-e29b-41d4-a716-446655440001', 'Downtown Office Complex', '456 Business Ave, Metro City, ST 67890', 'commercial', 1, 'ready'),
('550e8400-e29b-41d4-a716-446655440002', 'Riverside Condos', '789 River Rd, Riverside, ST 54321', 'residential', 16, 'ready')
ON CONFLICT (id) DO NOTHING;

-- Insert sample maintenance requests with proper UUIDs and valid enum values
INSERT INTO public.maintenance_requests (
  id, 
  property_id, 
  type, 
  category, 
  priority, 
  status, 
  title, 
  description, 
  unit_number, 
  estimated_cost, 
  work_order_number,
  created_at
) VALUES 
('550e8400-e29b-41d4-a716-446655441001', '550e8400-e29b-41d4-a716-446655440000', 'corrective', 'plumbing', 'high', 'pending', 
 'Kitchen Sink Leak', 'Kitchen sink is leaking from the faucet base. Water is pooling under the sink.', 
 '12A', 150.00, 'WO-2025-0001', NOW() - INTERVAL '2 hours'),

('550e8400-e29b-41d4-a716-446655441002', '550e8400-e29b-41d4-a716-446655440000', 'preventive', 'hvac', 'medium', 'scheduled', 
 'HVAC Filter Replacement', 'Quarterly HVAC filter replacement for units 8A-12A.', 
 '8A', 75.00, 'WO-2025-0002', NOW() - INTERVAL '1 day'),

('550e8400-e29b-41d4-a716-446655441003', '550e8400-e29b-41d4-a716-446655440001', 'corrective', 'electrical', 'urgent', 'in_progress', 
 'Lobby Light Fixture Repair', 'Main lobby light fixture is flickering and needs immediate attention.', 
 NULL, 200.00, 'WO-2025-0003', NOW() - INTERVAL '3 hours'),

('550e8400-e29b-41d4-a716-446655441004', '550e8400-e29b-41d4-a716-446655440002', 'corrective', 'general_maintenance', 'medium', 'completed', 
 'Refrigerator Repair', 'Tenant refrigerator not cooling properly. Compressor issue resolved.', 
 '4B', 320.00, 'WO-2025-0004', NOW() - INTERVAL '2 days'),

('550e8400-e29b-41d4-a716-446655441005', '550e8400-e29b-41d4-a716-446655440000', 'emergency', 'plumbing', 'urgent', 'pending', 
 'Water Heater Emergency', 'Hot water heater leaking in basement utility room. Immediate attention required.', 
 NULL, 850.00, 'WO-2025-0005', NOW() - INTERVAL '30 minutes'),

('550e8400-e29b-41d4-a716-446655441006', '550e8400-e29b-41d4-a716-446655440002', 'preventive', 'hvac', 'low', 'scheduled', 
 'Annual HVAC Inspection', 'Annual maintenance inspection for all HVAC units in building.', 
 NULL, 400.00, 'WO-2025-0006', NOW() - INTERVAL '5 days')
ON CONFLICT (id) DO NOTHING;