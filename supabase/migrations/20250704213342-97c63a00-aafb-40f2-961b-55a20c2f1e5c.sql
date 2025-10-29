-- Comprehensive Mock Data for Dual-Vertical Analytics Engine (Corrected)

-- First, insert mock vendors with correct column names
INSERT INTO public.vendors (id, company, category, contact_name, contact_phone, contact_email, is_priority, escalation_order, certifications, insurance_verified, is_active, created_at) VALUES
  ('11111111-1111-1111-1111-111111111111', 'AquaFix Plumbing', 'plumbing', 'Mike Rodriguez', '555-0101', 'contact@aquafix.com', true, 1, ARRAY['leak_repair', 'pipe_installation'], true, true, '2024-01-01'),
  ('22222222-2222-2222-2222-222222222222', 'Climate Control HVAC', 'hvac', 'Sarah Johnson', '555-0102', 'service@climatecontrol.com', true, 2, ARRAY['hvac_repair', 'system_installation'], true, true, '2024-01-01'),
  ('33333333-3333-3333-3333-333333333333', 'PowerTech Electrical', 'electrical', 'David Chen', '555-0103', 'info@powertech.com', true, 1, ARRAY['electrical_repair', 'panel_upgrade'], true, true, '2024-01-01'),
  ('44444444-4444-4444-4444-444444444444', 'General Maintenance Co', 'general_maintenance', 'Lisa Park', '555-0104', 'hello@generalm.com', false, 3, ARRAY['general_repair', 'maintenance'], true, true, '2024-01-01')
ON CONFLICT (id) DO NOTHING;

-- Insert realistic loss incidents across the three properties
INSERT INTO public.loss_incidents (id, property_id, type, size, description, date_occurred, date_reported, estimated_damage, unit_number, affected_areas, immediate_actions, reported_by, created_at) VALUES
  -- Sunset Apartments (Water damage patterns)
  ('a1111111-1111-1111-1111-111111111111', (SELECT id FROM properties WHERE name = 'Sunset Apartments'), 'water_damage', 'medium', 'Pipe burst in unit 2A causing water damage to flooring and walls', '2024-01-15 08:30:00', '2024-01-15 09:00:00', 3500.00, '2A', ARRAY['bathroom', 'hallway'], ARRAY['shut_off_water', 'contact_plumber'], (SELECT id FROM profiles LIMIT 1), '2024-01-15'),
  ('a2222222-2222-2222-2222-222222222222', (SELECT id FROM properties WHERE name = 'Sunset Apartments'), 'water_damage', 'small', 'Water leak from ceiling in unit 3B', '2024-02-20 14:15:00', '2024-02-20 14:30:00', 1200.00, '3B', ARRAY['living_room'], ARRAY['place_buckets', 'inspect_roof'], (SELECT id FROM profiles LIMIT 1), '2024-02-20'),
  ('a3333333-3333-3333-3333-333333333333', (SELECT id FROM properties WHERE name = 'Sunset Apartments'), 'water_damage', 'large', 'Major pipe failure affecting multiple units', '2024-03-10 06:00:00', '2024-03-10 06:15:00', 8500.00, 'Multiple', ARRAY['hallway', 'stairwell', 'units_1A_1B'], ARRAY['emergency_shutoff', 'evacuate_units'], (SELECT id FROM profiles LIMIT 1), '2024-03-10'),
  
  -- Downtown Office Complex (HVAC patterns)
  ('b1111111-1111-1111-1111-111111111111', (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), 'equipment_failure', 'medium', 'HVAC system failure on 3rd floor', '2024-01-25 11:00:00', '2024-01-25 11:30:00', 4200.00, 'Floor 3', ARRAY['office_spaces', 'conference_room'], ARRAY['portable_heating', 'schedule_repair'], (SELECT id FROM profiles LIMIT 1), '2024-01-25'),
  ('b2222222-2222-2222-2222-222222222222', (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), 'equipment_failure', 'small', 'Air conditioning unit malfunction', '2024-02-18 13:45:00', '2024-02-18 14:00:00', 850.00, 'Floor 2', ARRAY['east_wing'], ARRAY['fans_provided', 'maintenance_called'], (SELECT id FROM profiles LIMIT 1), '2024-02-18'),
  ('b3333333-3333-3333-3333-333333333333', (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), 'equipment_failure', 'large', 'Complete HVAC system breakdown', '2024-03-05 07:30:00', '2024-03-05 08:00:00', 12000.00, 'Entire Building', ARRAY['all_floors'], ARRAY['emergency_HVAC', 'tenant_notification'], (SELECT id FROM profiles LIMIT 1), '2024-03-05'),
  
  -- Riverside Condos (Electrical patterns)
  ('c1111111-1111-1111-1111-111111111111', (SELECT id FROM properties WHERE name = 'Riverside Condos'), 'electrical', 'medium', 'Electrical panel overload in unit 5C', '2024-02-05 19:20:00', '2024-02-05 19:45:00', 2800.00, '5C', ARRAY['electrical_panel', 'kitchen'], ARRAY['circuit_breaker_reset', 'electrician_called'], (SELECT id FROM profiles LIMIT 1), '2024-02-05'),
  ('c2222222-2222-2222-2222-222222222222', (SELECT id FROM properties WHERE name = 'Riverside Condos'), 'electrical', 'small', 'Outlet failure in common area', '2024-02-28 16:00:00', '2024-02-28 16:15:00', 450.00, 'Lobby', ARRAY['lobby'], ARRAY['isolate_circuit', 'temporary_lighting'], (SELECT id FROM profiles LIMIT 1), '2024-02-28'),
  ('c3333333-3333-3333-3333-333333333333', (SELECT id FROM properties WHERE name = 'Riverside Condos'), 'electrical', 'medium', 'Wiring issues affecting multiple units', '2024-03-12 20:30:00', '2024-03-12 21:00:00', 3200.00, 'Building A', ARRAY['units_4A_4B_4C'], ARRAY['power_restoration', 'emergency_electrician'], (SELECT id FROM profiles LIMIT 1), '2024-03-12');

-- Insert loss patterns detected from the incidents
INSERT INTO public.loss_patterns (id, pattern_type, property_id, unit_number, vendor_id, incident_type, pattern_description, occurrence_count, first_detected, last_occurrence, severity_score, total_cost, average_cost, risk_level, status, intervention_recommended, predicted_next_occurrence, confidence_score) VALUES
  -- Water damage pattern at Sunset Apartments
  ('p1111111-1111-1111-1111-111111111111', 'location', (SELECT id FROM properties WHERE name = 'Sunset Apartments'), NULL, '11111111-1111-1111-1111-111111111111', 'water_damage', 'Recurring water damage incidents in building', 3, now() - interval '2 months', now() - interval '2 weeks', 8, 13200.00, 4400.00, 'high', 'active', 'Comprehensive plumbing inspection and preventive maintenance program', now() + interval '1 month', 0.85),
  
  -- HVAC pattern at Downtown Office Complex
  ('p2222222-2222-2222-2222-222222222222', 'location', (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), NULL, '22222222-2222-2222-2222-222222222222', 'equipment_failure', 'HVAC system reliability issues across building', 3, now() - interval '2 months', now() - interval '1 week', 9, 17050.00, 5683.33, 'critical', 'active', 'HVAC system replacement and upgrade', now() + interval '2 weeks', 0.92),
  
  -- Electrical pattern at Riverside Condos
  ('p3333333-3333-3333-3333-333333333333', 'unit', (SELECT id FROM properties WHERE name = 'Riverside Condos'), 'Building A', '33333333-3333-3333-3333-333333333333', 'electrical', 'Electrical system overload in Building A units', 3, now() - interval '1 month', now() - interval '1 week', 7, 6450.00, 2150.00, 'high', 'active', 'Electrical panel upgrade and load balancing', now() + interval '3 weeks', 0.78),
  
  -- Vendor-specific patterns
  ('p4444444-4444-4444-4444-444444444444', 'vendor', NULL, NULL, '11111111-1111-1111-1111-111111111111', 'water_damage', 'AquaFix Plumbing showing declining response times', 4, now() - interval '3 months', now() - interval '1 week', 6, 8500.00, 2125.00, 'medium', 'monitoring', 'Consider alternative plumbing contractors', now() + interval '1 month', 0.70),
  
  -- Temporal pattern
  ('p5555555-5555-5555-5555-555555555555', 'temporal', NULL, NULL, NULL, 'equipment_failure', 'Equipment failures spike during winter months', 5, now() - interval '4 months', now() - interval '2 weeks', 5, 15600.00, 3120.00, 'medium', 'active', 'Seasonal maintenance preparation program', now() + interval '10 months', 0.65);

-- Insert vendor performance patterns
INSERT INTO public.vendor_performance_patterns (id, vendor_id, property_id, pattern_type, incident_count, time_period_days, performance_trend, impact_score, cost_impact, recommendation, action_required, escalation_level, related_loss_pattern_ids) VALUES
  ('v1111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', (SELECT id FROM properties WHERE name = 'Sunset Apartments'), 'repeat_service', 3, 60, 'declining', 0.75, 4500.00, 'Monitor closely - multiple repeat calls for same issues', true, 2, ARRAY['p1111111-1111-1111-1111-111111111111']),
  
  ('v2222222-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222', (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), 'quality_decline', 3, 45, 'critical', 0.90, 8500.00, 'Consider vendor replacement - recurring failures after service', true, 3, ARRAY['p2222222-2222-2222-2222-222222222222']),
  
  ('v3333333-3333-3333-3333-333333333333', '33333333-3333-3333-3333-333333333333', (SELECT id FROM properties WHERE name = 'Riverside Condos'), 'response_time', 2, 30, 'stable', 0.60, 1200.00, 'Response times within acceptable range', false, 0, ARRAY['p3333333-3333-3333-3333-333333333333']),
  
  ('v4444444-4444-4444-4444-444444444444', '44444444-4444-4444-4444-444444444444', NULL, 'cost_escalation', 4, 90, 'declining', 0.80, 6200.00, 'Costs increasing above market rate - renegotiate contract', true, 2, ARRAY['p4444444-4444-4444-4444-444444444444']);

-- Insert analytics insights
INSERT INTO public.analytics_insights (id, insight_type, severity, property_id, related_entity_type, related_entity_id, title, description, recommendations, potential_savings, confidence_level, priority_score, status) VALUES
  ('i1111111-1111-1111-1111-111111111111', 'pattern_detected', 'critical', (SELECT id FROM properties WHERE name = 'Sunset Apartments'), 'loss_incident', 'p1111111-1111-1111-1111-111111111111', 'Critical Water Damage Pattern Detected', 'Three water damage incidents in 2 months indicate systemic plumbing issues requiring immediate attention', ARRAY['Schedule comprehensive plumbing inspection', 'Implement preventive maintenance program', 'Consider pipe replacement in affected areas'], 8500.00, 0.90, 9, 'new'),
  
  ('i2222222-2222-2222-2222-222222222222', 'vendor_performance', 'high', (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), 'vendor', '22222222-2222-2222-2222-222222222222', 'HVAC Vendor Performance Decline', 'Climate Control HVAC showing repeated failures and quality issues', ARRAY['Evaluate alternative HVAC contractors', 'Request detailed service reports', 'Consider terminating current contract'], 12000.00, 0.85, 8, 'new'),
  
  ('i3333333-3333-3333-3333-333333333333', 'cost_anomaly', 'medium', (SELECT id FROM properties WHERE name = 'Riverside Condos'), 'loss_incident', 'p3333333-3333-3333-3333-333333333333', 'Electrical Repair Costs Above Average', 'Electrical repair costs 35% higher than property average, indicating potential overcharging', ARRAY['Get second opinion on electrical quotes', 'Negotiate better rates', 'Consider bulk electrical upgrade'], 2500.00, 0.75, 6, 'new'),
  
  ('i4444444-4444-4444-4444-444444444444', 'predictive_alert', 'high', NULL, 'building', NULL, 'Seasonal Equipment Failure Prediction', 'Historical data indicates 80% chance of increased equipment failures in next 2 months', ARRAY['Perform preventive maintenance on all HVAC systems', 'Stock critical spare parts', 'Schedule vendor availability'], 15000.00, 0.80, 7, 'new'),
  
  ('i5555555-5555-5555-5555-555555555555', 'intervention_opportunity', 'medium', (SELECT id FROM properties WHERE name = 'Sunset Apartments'), 'loss_pattern', 'p1111111-1111-1111-1111-111111111111', 'Preventive Maintenance Opportunity', 'Implementing proactive plumbing maintenance could prevent 70% of future water damage incidents', ARRAY['Install water leak detection sensors', 'Schedule monthly plumbing inspections', 'Create emergency response procedures'], 5200.00, 0.72, 5, 'new');

-- Insert pattern detection rules
INSERT INTO public.pattern_detection_rules (id, rule_name, rule_type, conditions, threshold_values, is_active, severity_level, auto_create_tasks, notification_settings, created_by) VALUES
  ('r1111111-1111-1111-1111-111111111111', 'Frequent Water Damage Alert', 'frequency', '{"incident_type": "water_damage", "time_window": "30_days"}', '{"max_incidents": 2, "escalation_threshold": 3}', true, 'high', true, '{"email": true, "sms": true, "dashboard": true}', (SELECT id FROM profiles LIMIT 1)),
  
  ('r2222222-2222-2222-2222-222222222222', 'High Cost Incident Threshold', 'cost', '{"single_incident": true}', '{"cost_threshold": 5000, "multiple_threshold": 10000}', true, 'critical', true, '{"email": true, "sms": true, "dashboard": true, "escalate_to_manager": true}', (SELECT id FROM profiles LIMIT 1)),
  
  ('r3333333-3333-3333-3333-333333333333', 'Vendor Performance Decline', 'vendor', '{"repeat_calls": true, "time_window": "60_days"}', '{"max_repeats": 2, "quality_score_min": 4.0}', true, 'medium', false, '{"email": true, "dashboard": true}', (SELECT id FROM profiles LIMIT 1)),
  
  ('r4444444-4444-4444-4444-444444444444', 'Location-Based Pattern Detection', 'location', '{"same_location": true, "incident_count": 3}', '{"time_window_days": 90, "cost_threshold": 3000}', true, 'high', true, '{"email": true, "dashboard": true, "create_inspection_task": true}', (SELECT id FROM profiles LIMIT 1)),
  
  ('r5555555-5555-5555-5555-555555555555', 'Seasonal Pattern Alert', 'temporal', '{"seasonal_analysis": true, "month_grouping": true}', '{"increase_percentage": 50, "minimum_incidents": 3}', true, 'medium', false, '{"email": true, "dashboard": true, "monthly_report": true}', (SELECT id FROM profiles LIMIT 1));

-- Update some maintenance requests to link with loss incidents for correlation
UPDATE maintenance_requests SET 
  description = 'Emergency water damage repair in unit 2A - pipe burst incident',
  estimated_cost = 3500.00,
  actual_cost = 3200.00,
  priority = 'urgent'
WHERE title LIKE '%Plumbing%' AND property_id = (SELECT id FROM properties WHERE name = 'Sunset Apartments');

UPDATE maintenance_requests SET 
  description = 'HVAC system failure repair on 3rd floor - complete system breakdown',
  estimated_cost = 12000.00,
  actual_cost = 11500.00,
  priority = 'urgent'
WHERE title LIKE '%HVAC%' AND property_id = (SELECT id FROM properties WHERE name = 'Downtown Office Complex');