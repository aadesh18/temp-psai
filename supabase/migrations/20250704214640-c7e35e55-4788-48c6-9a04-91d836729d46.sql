-- Fixed Mock Data for Dual-Vertical Analytics Engine
-- This corrects the UUID and enum issues from the previous migration

-- First, insert mock vendors (these should succeed)
INSERT INTO public.vendors (id, company, category, contact_name, contact_phone, contact_email, is_priority, escalation_order, certifications, insurance_verified, is_active, created_at) VALUES
  ('11111111-1111-1111-1111-111111111111', 'AquaFix Plumbing', 'plumbing', 'Mike Rodriguez', '555-0101', 'contact@aquafix.com', true, 1, ARRAY['leak_repair', 'pipe_installation'], true, true, '2024-01-01'),
  ('22222222-2222-2222-2222-222222222222', 'Climate Control HVAC', 'hvac', 'Sarah Johnson', '555-0102', 'service@climatecontrol.com', true, 2, ARRAY['hvac_repair', 'system_installation'], true, true, '2024-01-01'),
  ('33333333-3333-3333-3333-333333333333', 'PowerTech Electrical', 'electrical', 'David Chen', '555-0103', 'info@powertech.com', true, 1, ARRAY['electrical_repair', 'panel_upgrade'], true, true, '2024-01-01'),
  ('44444444-4444-4444-4444-444444444444', 'General Maintenance Co', 'general_maintenance', 'Lisa Park', '555-0104', 'hello@generalm.com', false, 3, ARRAY['general_repair', 'maintenance'], true, true, '2024-01-01')
ON CONFLICT (id) DO NOTHING;

-- Insert realistic loss incidents with correct enum values
INSERT INTO public.loss_incidents (id, property_id, type, size, description, date_occurred, date_reported, estimated_damage, unit_number, affected_areas, immediate_actions, reported_by, created_at) VALUES
  -- Sunset Apartments (Water incidents)
  ('a1111111-1111-1111-1111-111111111111', '550e8400-e29b-41d4-a716-446655440000', 'water', 'large', 'Pipe burst in unit 2A causing water damage to flooring and walls', '2024-01-15 08:30:00', '2024-01-15 09:00:00', 3500.00, '2A', ARRAY['bathroom', 'hallway'], ARRAY['shut_off_water', 'contact_plumber'], (SELECT id FROM profiles LIMIT 1), '2024-01-15'),
  ('a2222222-2222-2222-2222-222222222222', '550e8400-e29b-41d4-a716-446655440000', 'water', 'small', 'Water leak from ceiling in unit 3B', '2024-02-20 14:15:00', '2024-02-20 14:30:00', 1200.00, '3B', ARRAY['living_room'], ARRAY['place_buckets', 'inspect_roof'], (SELECT id FROM profiles LIMIT 1), '2024-02-20'),
  ('a3333333-3333-3333-3333-333333333333', '550e8400-e29b-41d4-a716-446655440000', 'water', 'large', 'Major pipe failure affecting multiple units', '2024-03-10 06:00:00', '2024-03-10 06:15:00', 8500.00, 'Multiple', ARRAY['hallway', 'stairwell', 'units_1A_1B'], ARRAY['emergency_shutoff', 'evacuate_units'], (SELECT id FROM profiles LIMIT 1), '2024-03-10'),
  
  -- Downtown Office Complex 
  ('b1111111-1111-1111-1111-111111111111', (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), 'structural', 'large', 'HVAC system failure on 3rd floor', '2024-01-25 11:00:00', '2024-01-25 11:30:00', 4200.00, 'Floor 3', ARRAY['office_spaces', 'conference_room'], ARRAY['portable_heating', 'schedule_repair'], (SELECT id FROM profiles LIMIT 1), '2024-01-25'),
  ('b2222222-2222-2222-2222-222222222222', (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), 'structural', 'small', 'Air conditioning unit malfunction', '2024-02-18 13:45:00', '2024-02-18 14:00:00', 850.00, 'Floor 2', ARRAY['east_wing'], ARRAY['fans_provided', 'maintenance_called'], (SELECT id FROM profiles LIMIT 1), '2024-02-18'),
  
  -- Riverside Condos 
  ('c1111111-1111-1111-1111-111111111111', (SELECT id FROM properties WHERE name = 'Riverside Condos'), 'electrical', 'large', 'Electrical panel overload in unit 5C', '2024-02-05 19:20:00', '2024-02-05 19:45:00', 2800.00, '5C', ARRAY['electrical_panel', 'kitchen'], ARRAY['circuit_breaker_reset', 'electrician_called'], (SELECT id FROM profiles LIMIT 1), '2024-02-05');

-- Insert loss patterns detected from the incidents
INSERT INTO public.loss_patterns (id, pattern_type, property_id, unit_number, vendor_id, incident_type, pattern_description, occurrence_count, first_detected, last_occurrence, severity_score, total_cost, average_cost, risk_level, status, intervention_recommended, predicted_next_occurrence, confidence_score) VALUES
  -- Water damage pattern at Sunset Apartments
  ('p1111111-1111-1111-1111-111111111111', 'location', '550e8400-e29b-41d4-a716-446655440000', NULL, '11111111-1111-1111-1111-111111111111', 'water', 'Recurring water damage incidents in building', 3, now() - interval '2 months', now() - interval '2 weeks', 8, 13200.00, 4400.00, 'high', 'active', 'Comprehensive plumbing inspection and preventive maintenance program', now() + interval '1 month', 0.85),
  
  -- HVAC pattern at Downtown Office Complex
  ('p2222222-2222-2222-2222-222222222222', 'location', (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), NULL, '22222222-2222-2222-2222-222222222222', 'structural', 'HVAC system reliability issues across building', 2, now() - interval '2 months', now() - interval '1 week', 9, 5050.00, 2525.00, 'critical', 'active', 'HVAC system replacement and upgrade', now() + interval '2 weeks', 0.92),
  
  -- Electrical pattern at Riverside Condos
  ('p3333333-3333-3333-3333-333333333333', 'unit', (SELECT id FROM properties WHERE name = 'Riverside Condos'), 'Building A', '33333333-3333-3333-3333-333333333333', 'electrical', 'Electrical system overload in Building A units', 1, now() - interval '1 month', now() - interval '1 week', 7, 2800.00, 2800.00, 'high', 'active', 'Electrical panel upgrade and load balancing', now() + interval '3 weeks', 0.78),
  
  -- Vendor-specific patterns
  ('p4444444-4444-4444-4444-444444444444', 'vendor', NULL, NULL, '11111111-1111-1111-1111-111111111111', 'water', 'AquaFix Plumbing response time patterns', 3, now() - interval '3 months', now() - interval '1 week', 6, 13200.00, 4400.00, 'medium', 'monitoring', 'Monitor plumbing contractor response times', now() + interval '1 month', 0.70),
  
  -- Temporal pattern
  ('p5555555-5555-5555-5555-555555555555', 'temporal', NULL, NULL, NULL, 'structural', 'Equipment failures increase during winter months', 2, now() - interval '4 months', now() - interval '2 weeks', 5, 5050.00, 2525.00, 'medium', 'active', 'Seasonal maintenance preparation program', now() + interval '10 months', 0.65);

-- Insert vendor performance patterns
INSERT INTO public.vendor_performance_patterns (id, vendor_id, property_id, pattern_type, incident_count, time_period_days, performance_trend, impact_score, cost_impact, recommendation, action_required, escalation_level, related_loss_pattern_ids) VALUES
  ('v1111111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', '550e8400-e29b-41d4-a716-446655440000', 'repeat_service', 3, 60, 'stable', 0.65, 4500.00, 'Monitor response times - multiple calls for water issues', false, 1, ARRAY['p1111111-1111-1111-1111-111111111111']),
  
  ('v2222222-2222-2222-2222-222222222222', '22222222-2222-2222-2222-222222222222', (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), 'quality_decline', 2, 45, 'declining', 0.80, 5050.00, 'HVAC contractor showing recurring failures', true, 2, ARRAY['p2222222-2222-2222-2222-222222222222']),
  
  ('v3333333-3333-3333-3333-333333333333', '33333333-3333-3333-3333-333333333333', (SELECT id FROM properties WHERE name = 'Riverside Condos'), 'response_time', 1, 30, 'stable', 0.60, 2800.00, 'Response times within acceptable range', false, 0, ARRAY['p3333333-3333-3333-3333-333333333333']);

-- Insert analytics insights with proper UUID references
INSERT INTO public.analytics_insights (id, insight_type, severity, property_id, related_entity_type, related_entity_id, title, description, recommendations, potential_savings, confidence_level, priority_score, status) VALUES
  ('i1111111-1111-1111-1111-111111111111', 'pattern_detected', 'critical', '550e8400-e29b-41d4-a716-446655440000', 'loss_pattern', 'p1111111-1111-1111-1111-111111111111', 'Water Damage Pattern Detected', 'Multiple water damage incidents indicate plumbing system issues requiring attention', ARRAY['Schedule comprehensive plumbing inspection', 'Implement preventive maintenance program', 'Consider pipe replacement in affected areas'], 8500.00, 0.85, 8, 'new'),
  
  ('i2222222-2222-2222-2222-222222222222', 'vendor_performance', 'high', (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), 'vendor', '22222222-2222-2222-2222-222222222222', 'HVAC Vendor Performance Concern', 'Climate Control HVAC showing repeated system failures', ARRAY['Evaluate alternative HVAC contractors', 'Request detailed service reports', 'Consider contract review'], 5000.00, 0.80, 7, 'new'),
  
  ('i3333333-3333-3333-3333-333333333333', 'cost_anomaly', 'medium', (SELECT id FROM properties WHERE name = 'Riverside Condos'), 'loss_incident', 'c1111111-1111-1111-1111-111111111111', 'Electrical Repair Cost Analysis', 'Electrical repair costs higher than average, review pricing', ARRAY['Get second opinion on electrical quotes', 'Negotiate better rates', 'Consider bulk electrical maintenance'], 1500.00, 0.70, 5, 'new'),
  
  ('i4444444-4444-4444-4444-444444444444', 'predictive_alert', 'high', NULL, 'building', NULL, 'Seasonal Equipment Failure Prediction', 'Historical data suggests increased equipment failures in upcoming season', ARRAY['Perform preventive maintenance on all HVAC systems', 'Stock critical spare parts', 'Schedule vendor availability'], 12000.00, 0.75, 6, 'new'),
  
  ('i5555555-5555-5555-5555-555555555555', 'intervention_opportunity', 'medium', '550e8400-e29b-41d4-a716-446655440000', 'loss_pattern', 'p4444444-4444-4444-4444-444444444444', 'Preventive Maintenance Opportunity', 'Implementing proactive plumbing maintenance could prevent future incidents', ARRAY['Install water leak detection sensors', 'Schedule monthly plumbing inspections', 'Create emergency response procedures'], 4000.00, 0.72, 4, 'new');

-- Insert pattern detection rules
INSERT INTO public.pattern_detection_rules (id, rule_name, rule_type, conditions, threshold_values, is_active, severity_level, auto_create_tasks, notification_settings, created_by) VALUES
  ('r1111111-1111-1111-1111-111111111111', 'Frequent Water Damage Alert', 'frequency', '{"incident_type": "water", "time_window": "30_days"}', '{"max_incidents": 2, "escalation_threshold": 3}', true, 'high', true, '{"email": true, "sms": true, "dashboard": true}', (SELECT id FROM profiles LIMIT 1)),
  
  ('r2222222-2222-2222-2222-222222222222', 'High Cost Incident Threshold', 'cost', '{"single_incident": true}', '{"cost_threshold": 5000, "multiple_threshold": 10000}', true, 'critical', true, '{"email": true, "sms": true, "dashboard": true, "escalate_to_manager": true}', (SELECT id FROM profiles LIMIT 1)),
  
  ('r3333333-3333-3333-3333-333333333333', 'Vendor Performance Decline', 'vendor', '{"repeat_calls": true, "time_window": "60_days"}', '{"max_repeats": 2, "quality_score_min": 4.0}', true, 'medium', false, '{"email": true, "dashboard": true}', (SELECT id FROM profiles LIMIT 1)),
  
  ('r4444444-4444-4444-4444-444444444444', 'Location-Based Pattern Detection', 'location', '{"same_location": true, "incident_count": 2}', '{"time_window_days": 90, "cost_threshold": 3000}', true, 'high', true, '{"email": true, "dashboard": true, "create_inspection_task": true}', (SELECT id FROM profiles LIMIT 1)),
  
  ('r5555555-5555-5555-5555-555555555555', 'Seasonal Pattern Alert', 'temporal', '{"seasonal_analysis": true, "month_grouping": true}', '{"increase_percentage": 30, "minimum_incidents": 2}', true, 'medium', false, '{"email": true, "dashboard": true, "monthly_report": true}', (SELECT id FROM profiles LIMIT 1));