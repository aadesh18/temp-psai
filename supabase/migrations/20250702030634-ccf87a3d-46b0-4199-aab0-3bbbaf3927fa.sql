-- Add comprehensive mock maintenance team data

-- Insert additional team members with diverse skills and backgrounds
INSERT INTO public.maintenance_teams (employee_id, name, phone, email, status, skills, certifications, shift_start, shift_end, emergency_contact, hire_date, current_location) VALUES
('MT005', 'Carlos Martinez', '555-0105', 'carlos.martinez@company.com', 'available', 
 '[{"skill": "Fire Safety", "level": "expert", "certified": true}, {"skill": "Emergency Response", "level": "expert", "certified": true}, {"skill": "General Maintenance", "level": "intermediate", "certified": false}]',
 '["Fire Safety Inspector", "CPR Certified", "First Aid"]', '06:00:00', '14:00:00',
 '{"name": "Maria Martinez", "phone": "555-9005", "relationship": "spouse"}', '2022-03-15',
 '{"lat": 40.7580, "lng": -73.9855, "timestamp": "2025-01-02T14:30:00Z"}'),

('MT006', 'Jennifer Kim', '555-0106', 'jennifer.kim@company.com', 'on_job',
 '[{"skill": "Security Systems", "level": "expert", "certified": true}, {"skill": "Access Control", "level": "expert", "certified": true}, {"skill": "Surveillance", "level": "intermediate", "certified": true}]',
 '["Security Systems Certified", "Access Control Professional", "CCTV Installation"]', '14:00:00', '22:00:00',
 '{"name": "James Kim", "phone": "555-9006", "relationship": "husband"}', '2021-08-22',
 '{"lat": 40.7505, "lng": -73.9934, "timestamp": "2025-01-02T14:25:00Z"}'),

('MT007', 'Robert Wilson', '555-0107', 'robert.wilson@company.com', 'en_route',
 '[{"skill": "Appliance Repair", "level": "expert", "certified": true}, {"skill": "Refrigeration", "level": "expert", "certified": true}, {"skill": "Kitchen Equipment", "level": "intermediate", "certified": false}]',
 '["Appliance Repair Certified", "Refrigeration License", "EPA 608"]', '08:00:00', '16:00:00',
 '{"name": "Susan Wilson", "phone": "555-9007", "relationship": "wife"}', '2020-01-10',
 '{"lat": 40.7614, "lng": -73.9776, "timestamp": "2025-01-02T14:20:00Z"}'),

('MT008', 'Ashley Brown', '555-0108', 'ashley.brown@company.com', 'available',
 '[{"skill": "Painting", "level": "expert", "certified": false}, {"skill": "Drywall", "level": "expert", "certified": false}, {"skill": "Flooring", "level": "intermediate", "certified": false}]',
 '["Lead-Safe Work Practices", "OSHA 10"]', '07:00:00', '15:00:00',
 '{"name": "Michael Brown", "phone": "555-9008", "relationship": "partner"}', '2023-05-12',
 '{"lat": 40.7282, "lng": -74.0776, "timestamp": "2025-01-02T14:15:00Z"}'),

('MT009', 'Thomas Garcia', '555-0109', 'thomas.garcia@company.com', 'break',
 '[{"skill": "Roofing", "level": "expert", "certified": true}, {"skill": "Waterproofing", "level": "expert", "certified": true}, {"skill": "Structural Repair", "level": "intermediate", "certified": false}]',
 '["Roofing Contractor License", "Safety Training", "Fall Protection"]', '09:00:00', '17:00:00',
 '{"name": "Elena Garcia", "phone": "555-9009", "relationship": "wife"}', '2019-11-03',
 '{"lat": 40.6892, "lng": -74.0445, "timestamp": "2025-01-02T14:10:00Z"}'),

('MT010', 'Rachel Davis', '555-0110', 'rachel.davis@company.com', 'available',
 '[{"skill": "Pool Maintenance", "level": "expert", "certified": true}, {"skill": "Chemical Handling", "level": "expert", "certified": true}, {"skill": "Water Systems", "level": "intermediate", "certified": true}]',
 '["Pool Operator License", "Chemical Safety", "Water Quality Testing"]', '10:00:00', '18:00:00',
 '{"name": "David Davis", "phone": "555-9010", "relationship": "husband"}', '2022-07-18',
 '{"lat": 40.7311, "lng": -73.9969, "timestamp": "2025-01-02T14:05:00Z"}')
ON CONFLICT (employee_id) DO NOTHING;

-- Insert performance metrics for all team members
INSERT INTO public.team_performance_metrics (
  team_member_id, period_start, period_end, insite22_score, jobs_completed, 
  avg_response_time, avg_completion_time, first_time_fix_rate, 
  customer_satisfaction_avg, efficiency_score, safety_incidents, 
  training_hours, overtime_hours
) 
SELECT 
  t.id,
  '2024-12-01'::date,
  '2024-12-31'::date,
  CASE 
    WHEN t.employee_id = 'MT001' THEN 92.5
    WHEN t.employee_id = 'MT002' THEN 89.3
    WHEN t.employee_id = 'MT003' THEN 94.1
    WHEN t.employee_id = 'MT004' THEN 87.8
    WHEN t.employee_id = 'MT005' THEN 91.2
    WHEN t.employee_id = 'MT006' THEN 88.7
    WHEN t.employee_id = 'MT007' THEN 93.4
    WHEN t.employee_id = 'MT008' THEN 85.9
    WHEN t.employee_id = 'MT009' THEN 90.6
    WHEN t.employee_id = 'MT010' THEN 86.3
  END,
  CASE 
    WHEN t.employee_id = 'MT001' THEN 28
    WHEN t.employee_id = 'MT002' THEN 32
    WHEN t.employee_id = 'MT003' THEN 25
    WHEN t.employee_id = 'MT004' THEN 19
    WHEN t.employee_id = 'MT005' THEN 24
    WHEN t.employee_id = 'MT006' THEN 21
    WHEN t.employee_id = 'MT007' THEN 30
    WHEN t.employee_id = 'MT008' THEN 22
    WHEN t.employee_id = 'MT009' THEN 18
    WHEN t.employee_id = 'MT010' THEN 26
  END,
  CASE 
    WHEN t.employee_id = 'MT001' THEN '00:25:00'::interval
    WHEN t.employee_id = 'MT002' THEN '00:18:00'::interval
    WHEN t.employee_id = 'MT003' THEN '00:15:00'::interval
    WHEN t.employee_id = 'MT004' THEN '00:35:00'::interval
    WHEN t.employee_id = 'MT005' THEN '00:12:00'::interval
    WHEN t.employee_id = 'MT006' THEN '00:22:00'::interval
    WHEN t.employee_id = 'MT007' THEN '00:28:00'::interval
    WHEN t.employee_id = 'MT008' THEN '00:40:00'::interval
    WHEN t.employee_id = 'MT009' THEN '00:30:00'::interval
    WHEN t.employee_id = 'MT010' THEN '00:20:00'::interval
  END,
  CASE 
    WHEN t.employee_id = 'MT001' THEN '02:15:00'::interval
    WHEN t.employee_id = 'MT002' THEN '01:45:00'::interval
    WHEN t.employee_id = 'MT003' THEN '01:30:00'::interval
    WHEN t.employee_id = 'MT004' THEN '03:20:00'::interval
    WHEN t.employee_id = 'MT005' THEN '01:55:00'::interval
    WHEN t.employee_id = 'MT006' THEN '02:40:00'::interval
    WHEN t.employee_id = 'MT007' THEN '02:05:00'::interval
    WHEN t.employee_id = 'MT008' THEN '03:45:00'::interval
    WHEN t.employee_id = 'MT009' THEN '04:10:00'::interval
    WHEN t.employee_id = 'MT010' THEN '02:25:00'::interval
  END,
  CASE 
    WHEN t.employee_id = 'MT001' THEN 0.89
    WHEN t.employee_id = 'MT002' THEN 0.94
    WHEN t.employee_id = 'MT003' THEN 0.92
    WHEN t.employee_id = 'MT004' THEN 0.78
    WHEN t.employee_id = 'MT005' THEN 0.96
    WHEN t.employee_id = 'MT006' THEN 0.85
    WHEN t.employee_id = 'MT007' THEN 0.91
    WHEN t.employee_id = 'MT008' THEN 0.73
    WHEN t.employee_id = 'MT009' THEN 0.88
    WHEN t.employee_id = 'MT010' THEN 0.82
  END,
  CASE 
    WHEN t.employee_id = 'MT001' THEN 4.7
    WHEN t.employee_id = 'MT002' THEN 4.8
    WHEN t.employee_id = 'MT003' THEN 4.9
    WHEN t.employee_id = 'MT004' THEN 4.2
    WHEN t.employee_id = 'MT005' THEN 4.6
    WHEN t.employee_id = 'MT006' THEN 4.4
    WHEN t.employee_id = 'MT007' THEN 4.5
    WHEN t.employee_id = 'MT008' THEN 4.1
    WHEN t.employee_id = 'MT009' THEN 4.3
    WHEN t.employee_id = 'MT010' THEN 4.0
  END,
  CASE 
    WHEN t.employee_id = 'MT001' THEN 92.5
    WHEN t.employee_id = 'MT002' THEN 89.3
    WHEN t.employee_id = 'MT003' THEN 94.1
    WHEN t.employee_id = 'MT004' THEN 87.8
    WHEN t.employee_id = 'MT005' THEN 91.2
    WHEN t.employee_id = 'MT006' THEN 88.7
    WHEN t.employee_id = 'MT007' THEN 93.4
    WHEN t.employee_id = 'MT008' THEN 85.9
    WHEN t.employee_id = 'MT009' THEN 90.6
    WHEN t.employee_id = 'MT010' THEN 86.3
  END,
  CASE 
    WHEN t.employee_id = 'MT001' THEN 0
    WHEN t.employee_id = 'MT002' THEN 1
    WHEN t.employee_id = 'MT003' THEN 0
    WHEN t.employee_id = 'MT004' THEN 0
    WHEN t.employee_id = 'MT005' THEN 0
    WHEN t.employee_id = 'MT006' THEN 0
    WHEN t.employee_id = 'MT007' THEN 1
    WHEN t.employee_id = 'MT008' THEN 0
    WHEN t.employee_id = 'MT009' THEN 0
    WHEN t.employee_id = 'MT010' THEN 0
  END,
  CASE 
    WHEN t.employee_id = 'MT001' THEN 8.0
    WHEN t.employee_id = 'MT002' THEN 12.5
    WHEN t.employee_id = 'MT003' THEN 6.0
    WHEN t.employee_id = 'MT004' THEN 4.5
    WHEN t.employee_id = 'MT005' THEN 16.0
    WHEN t.employee_id = 'MT006' THEN 10.0
    WHEN t.employee_id = 'MT007' THEN 7.5
    WHEN t.employee_id = 'MT008' THEN 3.0
    WHEN t.employee_id = 'MT009' THEN 14.0
    WHEN t.employee_id = 'MT010' THEN 11.5
  END,
  CASE 
    WHEN t.employee_id = 'MT001' THEN 5.2
    WHEN t.employee_id = 'MT002' THEN 8.7
    WHEN t.employee_id = 'MT003' THEN 3.1
    WHEN t.employee_id = 'MT004' THEN 2.4
    WHEN t.employee_id = 'MT005' THEN 12.5
    WHEN t.employee_id = 'MT006' THEN 6.8
    WHEN t.employee_id = 'MT007' THEN 4.9
    WHEN t.employee_id = 'MT008' THEN 1.5
    WHEN t.employee_id = 'MT009' THEN 9.3
    WHEN t.employee_id = 'MT010' THEN 7.6
  END
FROM public.maintenance_teams t
ON CONFLICT DO NOTHING;

-- Insert recent location data for team members
INSERT INTO public.team_locations (team_member_id, latitude, longitude, accuracy, speed, location_type, created_at)
SELECT 
  t.id,
  CASE 
    WHEN t.employee_id = 'MT001' THEN 40.7128
    WHEN t.employee_id = 'MT002' THEN 40.7489
    WHEN t.employee_id = 'MT003' THEN 40.7282
    WHEN t.employee_id = 'MT004' THEN 40.6892
    WHEN t.employee_id = 'MT005' THEN 40.7580
    WHEN t.employee_id = 'MT006' THEN 40.7505
    WHEN t.employee_id = 'MT007' THEN 40.7614
    WHEN t.employee_id = 'MT008' THEN 40.7282
    WHEN t.employee_id = 'MT009' THEN 40.6892
    WHEN t.employee_id = 'MT010' THEN 40.7311
  END + (RANDOM() - 0.5) * 0.01,
  CASE 
    WHEN t.employee_id = 'MT001' THEN -74.0060
    WHEN t.employee_id = 'MT002' THEN -73.9857
    WHEN t.employee_id = 'MT003' THEN -74.0776
    WHEN t.employee_id = 'MT004' THEN -74.0445
    WHEN t.employee_id = 'MT005' THEN -73.9855
    WHEN t.employee_id = 'MT006' THEN -73.9934
    WHEN t.employee_id = 'MT007' THEN -73.9776
    WHEN t.employee_id = 'MT008' THEN -74.0776
    WHEN t.employee_id = 'MT009' THEN -74.0445
    WHEN t.employee_id = 'MT010' THEN -73.9969
  END + (RANDOM() - 0.5) * 0.01,
  5.0 + RANDOM() * 10,
  CASE WHEN RANDOM() > 0.5 THEN 15.5 + RANDOM() * 20 ELSE NULL END,
  CASE 
    WHEN t.status = 'on_job' THEN 'job_site'
    WHEN t.status = 'en_route' THEN 'tracking'
    WHEN t.status = 'break' THEN 'break'
    ELSE 'tracking'
  END,
  NOW() - (RANDOM() * INTERVAL '2 hours')
FROM public.maintenance_teams t;

-- Insert customer ratings for team members
INSERT INTO public.customer_ratings (
  maintenance_request_id, team_member_id, customer_id, overall_rating,
  communication_rating, timeliness_rating, quality_rating, professionalism_rating,
  comments, would_request_again
)
SELECT 
  mr.id,
  mt.id,
  p.id,
  4 + FLOOR(RANDOM() * 2)::integer, -- 4 or 5 stars
  4 + FLOOR(RANDOM() * 2)::integer,
  3 + FLOOR(RANDOM() * 3)::integer, -- 3-5 stars
  4 + FLOOR(RANDOM() * 2)::integer,
  4 + FLOOR(RANDOM() * 2)::integer,
  CASE FLOOR(RANDOM() * 5)
    WHEN 0 THEN 'Excellent work! Very professional and completed on time.'
    WHEN 1 THEN 'Great service, would definitely request this technician again.'
    WHEN 2 THEN 'Quick response and quality work. Highly recommended.'
    WHEN 3 THEN 'Professional and knowledgeable. Fixed the issue perfectly.'
    ELSE 'Outstanding service and communication throughout the process.'
  END,
  RANDOM() > 0.2 -- 80% would request again
FROM public.maintenance_requests mr
CROSS JOIN public.maintenance_teams mt
CROSS JOIN public.profiles p
WHERE RANDOM() < 0.3 -- Only some combinations
LIMIT 25;

-- Insert team assignments linking current work orders to team members
INSERT INTO public.team_assignments (
  team_member_id, maintenance_request_id, assigned_at, started_at,
  estimated_duration, assignment_method, notes
)
SELECT 
  mt.id,
  mr.id,
  mr.created_at + INTERVAL '30 minutes',
  CASE 
    WHEN mr.status IN ('in_progress', 'completed') 
    THEN mr.created_at + INTERVAL '1 hour'
    ELSE NULL 
  END,
  CASE mr.category
    WHEN 'plumbing' THEN INTERVAL '2 hours'
    WHEN 'hvac' THEN INTERVAL '3 hours'
    WHEN 'electrical' THEN INTERVAL '1.5 hours'
    WHEN 'appliance' THEN INTERVAL '2.5 hours'
    ELSE INTERVAL '1 hour'
  END,
  CASE 
    WHEN RANDOM() > 0.7 THEN 'manual'
    WHEN RANDOM() > 0.5 THEN 'emergency'
    ELSE 'ai_dispatch'
  END,
  CASE FLOOR(RANDOM() * 4)
    WHEN 0 THEN 'High priority assignment - customer callback'
    WHEN 1 THEN 'Follow-up visit - previous work incomplete'
    WHEN 2 THEN 'Emergency dispatch - system failure'
    ELSE 'Standard assignment via AI optimization'
  END
FROM public.maintenance_requests mr
CROSS JOIN LATERAL (
  SELECT mt.id 
  FROM public.maintenance_teams mt 
  WHERE mt.status IN ('available', 'on_job', 'en_route')
  ORDER BY RANDOM() 
  LIMIT 1
) mt
WHERE RANDOM() < 0.8; -- 80% of work orders have assignments

-- Add AI dispatch logs for recent assignments
INSERT INTO public.ai_dispatch_logs (
  maintenance_request_id, assigned_team_member_id, dispatch_algorithm_version,
  decision_factors, confidence_score, alternative_assignments, outcome_score
)
SELECT 
  ta.maintenance_request_id,
  ta.team_member_id,
  'v2.1-enhanced',
  jsonb_build_object(
    'skill_match', 0.85 + RANDOM() * 0.15,
    'proximity', 0.70 + RANDOM() * 0.30,
    'availability', 0.90 + RANDOM() * 0.10,
    'workload', 0.65 + RANDOM() * 0.35,
    'customer_preference', 0.75 + RANDOM() * 0.25
  ),
  0.8 + RANDOM() * 0.2,
  jsonb_build_array(
    jsonb_build_object('team_member_id', (SELECT id FROM maintenance_teams ORDER BY RANDOM() LIMIT 1), 'score', 0.7 + RANDOM() * 0.2),
    jsonb_build_object('team_member_id', (SELECT id FROM maintenance_teams ORDER BY RANDOM() LIMIT 1), 'score', 0.6 + RANDOM() * 0.3)
  ),
  CASE 
    WHEN RANDOM() > 0.8 THEN 4.5 + RANDOM() * 0.5
    WHEN RANDOM() > 0.6 THEN 4.0 + RANDOM() * 0.5
    ELSE 3.5 + RANDOM() * 0.5
  END
FROM public.team_assignments ta
WHERE ta.assignment_method = 'ai_dispatch'
LIMIT 15;