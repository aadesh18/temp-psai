-- Create additional mock maintenance requests linked to team members
INSERT INTO public.maintenance_requests (
  property_id, work_order_number, title, description, type, category, priority, status, 
  requested_by, assigned_to, scheduled_date, estimated_cost, created_at, updated_at
) VALUES
-- Assign work orders to team members who are "on_job"
('550e8400-e29b-41d4-a716-446655440000', 'WO-2025-0010', 'HVAC Unit Repair - Building A', 
 'Main HVAC unit in Building A is making unusual noises and not cooling properly. Requires immediate attention.', 
 'corrective', 'hvac', 'high', 'in_progress', 
 '550e8400-e29b-41d4-a716-446655440001', 
 (SELECT id FROM maintenance_teams WHERE employee_id = 'MT002' LIMIT 1),
 NOW() + INTERVAL '2 hours', 850, NOW() - INTERVAL '3 hours', NOW()),

('550e8400-e29b-41d4-a716-446655440000', 'WO-2025-0011', 'Plumbing Emergency - Unit 15B', 
 'Burst pipe in unit 15B causing water damage. Emergency repair needed immediately.', 
 'emergency', 'plumbing', 'urgent', 'in_progress', 
 '550e8400-e29b-41d4-a716-446655440002', 
 (SELECT id FROM maintenance_teams WHERE employee_id = 'MT006' LIMIT 1),
 NOW() + INTERVAL '1 hour', 1200, NOW() - INTERVAL '2 hours', NOW()),

-- Assign work orders to team members who are "en_route"
('550e8400-e29b-41d4-a716-446655440000', 'WO-2025-0012', 'Appliance Repair - Unit 8C', 
 'Repair dishwasher and refrigerator in unit 8C that stopped working after power outage.', 
 'corrective', 'general_maintenance', 'medium', 'scheduled', 
 '550e8400-e29b-41d4-a716-446655440003', 
 (SELECT id FROM maintenance_teams WHERE employee_id = 'MT007' LIMIT 1),
 NOW() + INTERVAL '30 minutes', 400, NOW() - INTERVAL '1 hour', NOW()),

('550e8400-e29b-41d4-a716-446655440000', 'WO-2025-0013', 'Roof Leak Inspection - Building C', 
 'Reports of water stains on ceiling of top floor units. Requires immediate roof inspection.', 
 'inspection', 'general_maintenance', 'high', 'scheduled', 
 '550e8400-e29b-41d4-a716-446655440004', 
 (SELECT id FROM maintenance_teams WHERE employee_id = 'MT009' LIMIT 1),
 NOW() + INTERVAL '45 minutes', 600, NOW() - INTERVAL '4 hours', NOW()),

-- Add some pending work orders for available team members to be assigned to
('550e8400-e29b-41d4-a716-446655440000', 'WO-2025-0014', 'Pool Equipment Maintenance', 
 'Weekly pool equipment maintenance and chemical balancing for community pool.', 
 'preventive', 'general_maintenance', 'low', 'pending', 
 '550e8400-e29b-41d4-a716-446655440005', 
 NULL, NOW() + INTERVAL '6 hours', 200, NOW() - INTERVAL '12 hours', NOW()),

('550e8400-e29b-41d4-a716-446655440000', 'WO-2025-0015', 'Security System Check - Main Gate', 
 'Monthly security system diagnostic and access control verification.', 
 'preventive', 'security', 'medium', 'pending', 
 '550e8400-e29b-41d4-a716-446655440006', 
 NULL, NOW() + INTERVAL '4 hours', 150, NOW() - INTERVAL '8 hours', NOW()),

('550e8400-e29b-41d4-a716-446655440000', 'WO-2025-0016', 'Painting Touch-up - Lobby Area', 
 'Touch-up paint work needed in main lobby area due to recent wall damage.', 
 'corrective', 'general_maintenance', 'low', 'pending', 
 '550e8400-e29b-41d4-a716-446655440007', 
 NULL, NOW() + INTERVAL '8 hours', 300, NOW() - INTERVAL '6 hours', NOW()),

('550e8400-e29b-41d4-a716-446655440000', 'WO-2025-0017', 'Fire Safety Equipment Check', 
 'Quarterly inspection of fire extinguishers, smoke detectors, and emergency exits.', 
 'inspection', 'fire', 'high', 'pending', 
 '550e8400-e29b-41d4-a716-446655440008', 
 NULL, NOW() + INTERVAL '3 hours', 250, NOW() - INTERVAL '10 hours', NOW());

-- Create team assignments for the assigned work orders
INSERT INTO public.team_assignments (
  team_member_id, maintenance_request_id, assigned_at, started_at, 
  estimated_duration, assignment_method, notes
) VALUES
-- MT002 (Mike Johnson) - HVAC repair
((SELECT id FROM maintenance_teams WHERE employee_id = 'MT002' LIMIT 1),
 (SELECT id FROM maintenance_requests WHERE work_order_number = 'WO-2025-0010' LIMIT 1),
 NOW() - INTERVAL '3 hours', NOW() - INTERVAL '2 hours 30 minutes', 
 INTERVAL '4 hours', 'ai_dispatch', 'Technician has extensive HVAC experience. Estimated completion by 2 PM.'),

-- MT006 (Jennifer Kim) - Plumbing emergency  
((SELECT id FROM maintenance_teams WHERE employee_id = 'MT006' LIMIT 1),
 (SELECT id FROM maintenance_requests WHERE work_order_number = 'WO-2025-0011' LIMIT 1),
 NOW() - INTERVAL '2 hours', NOW() - INTERVAL '1 hour 45 minutes', 
 INTERVAL '3 hours', 'emergency_dispatch', 'Emergency response. Water shut-off completed. Working on pipe replacement.'),

-- MT007 (Robert Wilson) - Appliance repair
((SELECT id FROM maintenance_teams WHERE employee_id = 'MT007' LIMIT 1),
 (SELECT id FROM maintenance_requests WHERE work_order_number = 'WO-2025-0012' LIMIT 1),
 NOW() - INTERVAL '1 hour', NULL, 
 INTERVAL '2 hours', 'ai_dispatch', 'En route to property. ETA 15 minutes. All tools and parts ready for appliance repair.'),

-- MT009 (Thomas Garcia) - Roof inspection
((SELECT id FROM maintenance_teams WHERE employee_id = 'MT009' LIMIT 1),
 (SELECT id FROM maintenance_requests WHERE work_order_number = 'WO-2025-0013' LIMIT 1),
 NOW() - INTERVAL '4 hours', NULL, 
 INTERVAL '3 hours', 'ai_dispatch', 'Traveling to Building C with inspection equipment. Weather conditions favorable.');

-- Add some maintenance notes for active jobs
INSERT INTO public.maintenance_notes (
  maintenance_request_id, user_id, content, is_internal, created_at
) VALUES
-- Notes for HVAC repair
((SELECT id FROM maintenance_requests WHERE work_order_number = 'WO-2025-0010' LIMIT 1),
 (SELECT user_id FROM maintenance_teams WHERE employee_id = 'MT002' LIMIT 1),
 'Initial diagnosis complete. Compressor motor bearings need replacement. Ordering parts now.', 
 false, NOW() - INTERVAL '1 hour'),

((SELECT id FROM maintenance_requests WHERE work_order_number = 'WO-2025-0010' LIMIT 1),
 (SELECT user_id FROM maintenance_teams WHERE employee_id = 'MT002' LIMIT 1),
 'Tenant reports temperature has improved slightly since temporary fix applied.', 
 false, NOW() - INTERVAL '30 minutes'),

-- Notes for plumbing emergency
((SELECT id FROM maintenance_requests WHERE work_order_number = 'WO-2025-0011' LIMIT 1),
 (SELECT user_id FROM maintenance_teams WHERE employee_id = 'MT006' LIMIT 1),
 'Water main shut off successfully. Damage assessment shows water reached bedroom carpet.', 
 false, NOW() - INTERVAL '1 hour 30 minutes'),

((SELECT id FROM maintenance_requests WHERE work_order_number = 'WO-2025-0011' LIMIT 1),
 (SELECT user_id FROM maintenance_teams WHERE employee_id = 'MT006' LIMIT 1),
 'New pipe section installed. Testing water pressure and checking for leaks.', 
 false, NOW() - INTERVAL '20 minutes');