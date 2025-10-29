-- Simple Mock Data Insert with Proper UUID Casting

-- Insert mock vendors 
INSERT INTO public.vendors (id, company, category, contact_name, contact_phone, contact_email, is_priority, escalation_order, certifications, insurance_verified, is_active, created_at) VALUES
  ('11111111-1111-1111-1111-111111111111'::uuid, 'AquaFix Plumbing', 'plumbing', 'Mike Rodriguez', '555-0101', 'contact@aquafix.com', true, 1, ARRAY['leak_repair', 'pipe_installation'], true, true, '2024-01-01'),
  ('22222222-2222-2222-2222-222222222222'::uuid, 'Climate Control HVAC', 'hvac', 'Sarah Johnson', '555-0102', 'service@climatecontrol.com', true, 2, ARRAY['hvac_repair', 'system_installation'], true, true, '2024-01-01'),
  ('33333333-3333-3333-3333-333333333333'::uuid, 'PowerTech Electrical', 'electrical', 'David Chen', '555-0103', 'info@powertech.com', true, 1, ARRAY['electrical_repair', 'panel_upgrade'], true, true, '2024-01-01')
ON CONFLICT (id) DO NOTHING;

-- Insert loss incidents with proper casting
INSERT INTO public.loss_incidents (id, property_id, type, size, description, date_occurred, date_reported, estimated_damage, unit_number, affected_areas, immediate_actions, reported_by, created_at) VALUES
  ('a1111111-1111-1111-1111-111111111111'::uuid, '550e8400-e29b-41d4-a716-446655440000'::uuid, 'water', 'large', 'Pipe burst in unit 2A causing water damage to flooring and walls', '2024-01-15 08:30:00', '2024-01-15 09:00:00', 3500.00, '2A', ARRAY['bathroom', 'hallway'], ARRAY['shut_off_water', 'contact_plumber'], (SELECT id FROM profiles LIMIT 1), '2024-01-15'),
  ('a2222222-2222-2222-2222-222222222222'::uuid, '550e8400-e29b-41d4-a716-446655440000'::uuid, 'water', 'small', 'Water leak from ceiling in unit 3B', '2024-02-20 14:15:00', '2024-02-20 14:30:00', 1200.00, '3B', ARRAY['living_room'], ARRAY['place_buckets', 'inspect_roof'], (SELECT id FROM profiles LIMIT 1), '2024-02-20'),
  ('b1111111-1111-1111-1111-111111111111'::uuid, (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), 'structural', 'large', 'HVAC system failure on 3rd floor', '2024-01-25 11:00:00', '2024-01-25 11:30:00', 4200.00, 'Floor 3', ARRAY['office_spaces', 'conference_room'], ARRAY['portable_heating', 'schedule_repair'], (SELECT id FROM profiles LIMIT 1), '2024-01-25');

-- Insert loss patterns with explicit UUID casting
INSERT INTO public.loss_patterns (id, pattern_type, property_id, unit_number, vendor_id, incident_type, pattern_description, occurrence_count, first_detected, last_occurrence, severity_score, total_cost, average_cost, risk_level, status, intervention_recommended, predicted_next_occurrence, confidence_score) VALUES
  ('p1111111-1111-1111-1111-111111111111'::uuid, 'location', '550e8400-e29b-41d4-a716-446655440000'::uuid, NULL, '11111111-1111-1111-1111-111111111111'::uuid, 'water', 'Recurring water damage incidents in building', 3, now() - interval '2 months', now() - interval '2 weeks', 8, 13200.00, 4400.00, 'high', 'active', 'Comprehensive plumbing inspection and preventive maintenance program', now() + interval '1 month', 0.85),
  ('p2222222-2222-2222-2222-222222222222'::uuid, 'location', (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), NULL, '22222222-2222-2222-2222-222222222222'::uuid, 'structural', 'HVAC system reliability issues across building', 2, now() - interval '2 months', now() - interval '1 week', 9, 5050.00, 2525.00, 'critical', 'active', 'HVAC system replacement and upgrade', now() + interval '2 weeks', 0.92);

-- Insert vendor performance patterns
INSERT INTO public.vendor_performance_patterns (id, vendor_id, property_id, pattern_type, incident_count, time_period_days, performance_trend, impact_score, cost_impact, recommendation, action_required, escalation_level, related_loss_pattern_ids) VALUES
  ('v1111111-1111-1111-1111-111111111111'::uuid, '11111111-1111-1111-1111-111111111111'::uuid, '550e8400-e29b-41d4-a716-446655440000'::uuid, 'repeat_service', 3, 60, 'stable', 0.65, 4500.00, 'Monitor response times - multiple calls for water issues', false, 1, ARRAY['p1111111-1111-1111-1111-111111111111'::uuid]);

-- Insert analytics insights
INSERT INTO public.analytics_insights (id, insight_type, severity, property_id, related_entity_type, related_entity_id, title, description, recommendations, potential_savings, confidence_level, priority_score, status) VALUES
  ('i1111111-1111-1111-1111-111111111111'::uuid, 'pattern_detected', 'critical', '550e8400-e29b-41d4-a716-446655440000'::uuid, 'loss_pattern', 'p1111111-1111-1111-1111-111111111111'::uuid, 'Water Damage Pattern Detected', 'Multiple water damage incidents indicate plumbing system issues requiring attention', ARRAY['Schedule comprehensive plumbing inspection', 'Implement preventive maintenance program', 'Consider pipe replacement in affected areas'], 8500.00, 0.85, 8, 'new'),
  ('i2222222-2222-2222-2222-222222222222'::uuid, 'vendor_performance', 'high', (SELECT id FROM properties WHERE name = 'Downtown Office Complex'), 'vendor', '22222222-2222-2222-2222-222222222222'::uuid, 'HVAC Vendor Performance Concern', 'Climate Control HVAC showing repeated system failures', ARRAY['Evaluate alternative HVAC contractors', 'Request detailed service reports', 'Consider contract review'], 5000.00, 0.80, 7, 'new');

-- Insert pattern detection rules
INSERT INTO public.pattern_detection_rules (id, rule_name, rule_type, conditions, threshold_values, is_active, severity_level, auto_create_tasks, notification_settings, created_by) VALUES
  ('r1111111-1111-1111-1111-111111111111'::uuid, 'Frequent Water Damage Alert', 'frequency', '{"incident_type": "water", "time_window": "30_days"}', '{"max_incidents": 2, "escalation_threshold": 3}', true, 'high', true, '{"email": true, "sms": true, "dashboard": true}', (SELECT id FROM profiles LIMIT 1));