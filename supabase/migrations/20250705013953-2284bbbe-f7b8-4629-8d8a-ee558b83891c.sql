-- Risk Mapping Mock Data Population (Final)
-- Add 17 new properties across risk-prone regions
INSERT INTO properties (name, address, type, status, units) VALUES
-- California Properties (High Fire/Seismic Risk)
('Sunset Ridge Apartments', '1234 Sunset Blvd, Los Angeles, CA 90028', 'residential', 'ready', 24),
('Silicon Valley Office Complex', '5678 Tech Drive, San Jose, CA 95110', 'commercial', 'ready', 1),
('Napa Valley Vineyard Estate', '9012 Wine Country Rd, Napa, CA 94558', 'commercial', 'ready', 3),
('Oakland Residential Complex', '3456 Bay Area Blvd, Oakland, CA 94612', 'residential', 'ready', 48),
('Malibu Coastal Resort', '7890 Pacific Coast Hwy, Malibu, CA 90265', 'commercial', 'ready', 12),
('Sacramento Industrial Park', '2468 Industrial Way, Sacramento, CA 95834', 'industrial', 'ready', 6),

-- Florida Properties (Hurricane/Flood Risk)
('Miami Beach Condos', '1357 Ocean Drive, Miami Beach, FL 33139', 'residential', 'ready', 32),
('Orlando Shopping Center', '2468 Theme Park Blvd, Orlando, FL 32819', 'commercial', 'ready', 8),
('Tampa Bay Waterfront', '9876 Harbor View Dr, Tampa, FL 33602', 'residential', 'ready', 16),
('Jacksonville Port Facility', '5432 Port Authority Rd, Jacksonville, FL 32226', 'industrial', 'ready', 4),

-- Texas Properties (Tornado/Flood Risk)
('Dallas Downtown Tower', '1111 Commerce St, Dallas, TX 75201', 'commercial', 'ready', 1),
('Houston Energy Complex', '3333 Oil Refinery Rd, Houston, TX 77002', 'industrial', 'ready', 12),
('Austin Tech Campus', '5555 Innovation Blvd, Austin, TX 78701', 'commercial', 'ready', 6),

-- Northeast Properties (Winter Storm Risk)
('Manhattan Financial District', '7777 Wall Street, New York, NY 10005', 'commercial', 'ready', 1),
('Boston Harbor Apartments', '9999 Harbor Front, Boston, MA 02110', 'residential', 'ready', 28),

-- Midwest Properties (Tornado Risk)
('Chicago Wind City Plaza', '1122 Windy Ave, Chicago, IL 60601', 'commercial', 'ready', 1),
('Kansas City Grain Facility', '3344 Wheat Field Rd, Kansas City, MO 64108', 'industrial', 'ready', 8);

-- Insert property risk scores with FICO-like scoring (300-850)
INSERT INTO property_risk_scores (property_id, risk_score, structural_risk, maintenance_risk, compliance_risk, location_risk, market_risk, confidence_level)
SELECT 
  p.id,
  CASE 
    -- California (high fire/seismic risk) - scores 650-850
    WHEN p.address LIKE '%CA%' THEN 
      CASE 
        WHEN p.address LIKE '%Malibu%' OR p.address LIKE '%Los Angeles%' THEN 750 + floor(random() * 100)
        WHEN p.address LIKE '%San Jose%' OR p.address LIKE '%Oakland%' THEN 680 + floor(random() * 80)
        ELSE 650 + floor(random() * 100)
      END
    -- Florida (hurricane risk) - scores 620-800  
    WHEN p.address LIKE '%FL%' THEN
      CASE 
        WHEN p.address LIKE '%Miami%' OR p.address LIKE '%Tampa%' THEN 720 + floor(random() * 80)
        ELSE 620 + floor(random() * 100)
      END
    -- Texas (varied risk) - scores 550-700
    WHEN p.address LIKE '%TX%' THEN 550 + floor(random() * 150)
    -- Northeast (moderate risk) - scores 450-600
    WHEN p.address LIKE '%NY%' OR p.address LIKE '%MA%' THEN 450 + floor(random() * 150)
    -- Midwest (tornado risk) - scores 500-650
    WHEN p.address LIKE '%IL%' OR p.address LIKE '%MO%' THEN 500 + floor(random() * 150)
    ELSE 400 + floor(random() * 200)
  END as risk_score,
  CASE 
    WHEN p.type = 'industrial' THEN 40 + floor(random() * 40)
    WHEN p.type = 'commercial' THEN 30 + floor(random() * 30)
    ELSE 25 + floor(random() * 35)
  END as structural_risk,
  20 + floor(random() * 40) as maintenance_risk,
  15 + floor(random() * 25) as compliance_risk,
  CASE 
    WHEN p.address LIKE '%CA%' THEN 70 + floor(random() * 25)
    WHEN p.address LIKE '%FL%' THEN 65 + floor(random() * 20)
    WHEN p.address LIKE '%TX%' THEN 45 + floor(random() * 25)
    ELSE 30 + floor(random() * 30)
  END as location_risk,
  35 + floor(random() * 30) as market_risk,
  70 + floor(random() * 25) as confidence_level
FROM properties p
WHERE p.id NOT IN (SELECT property_id FROM property_risk_scores WHERE property_id IS NOT NULL);

-- Insert weather alerts for high-risk properties
INSERT INTO property_weather_alerts (property_id, alert_id, title, alert_type, severity, urgency, certainty, description, effective_at, expires_at)
SELECT 
  p.id,
  'ALERT_' || substr(p.id::text, 1, 8) || '_' || floor(random() * 10000)::text,
  CASE 
    WHEN p.address LIKE '%CA%' THEN 'Red Flag Warning'
    WHEN p.address LIKE '%FL%' THEN 'Hurricane Watch'
    WHEN p.address LIKE '%TX%' THEN 'Severe Thunderstorm Warning'
    WHEN p.address LIKE '%IL%' OR p.address LIKE '%MO%' THEN 'Tornado Watch'
    ELSE 'Winter Storm Advisory'
  END as title,
  CASE 
    WHEN p.address LIKE '%CA%' THEN 'Fire Weather'
    WHEN p.address LIKE '%FL%' THEN 'Hurricane'
    WHEN p.address LIKE '%TX%' THEN 'Severe Weather'
    WHEN p.address LIKE '%IL%' OR p.address LIKE '%MO%' THEN 'Tornado'
    ELSE 'Winter Weather'
  END as alert_type,
  CASE 
    WHEN prs.risk_score > 700 THEN 'Severe'
    WHEN prs.risk_score > 550 THEN 'Moderate'
    ELSE 'Minor'
  END as severity,
  'Expected' as urgency,
  'Likely' as certainty,
  CASE 
    WHEN p.address LIKE '%CA%' THEN 'Critical fire weather conditions with strong winds and low humidity.'
    WHEN p.address LIKE '%FL%' THEN 'Hurricane conditions possible with storm surge and flooding.'
    WHEN p.address LIKE '%TX%' THEN 'Severe thunderstorms with large hail and damaging winds possible.'
    WHEN p.address LIKE '%IL%' OR p.address LIKE '%MO%' THEN 'Conditions favorable for tornado development.'
    ELSE 'Heavy snow and ice accumulation possible.'
  END as description,
  now() - interval '2 hours' as effective_at,
  now() + interval '24 hours' as expires_at
FROM properties p
JOIN property_risk_scores prs ON p.id = prs.property_id
WHERE prs.risk_score > 600
AND p.name NOT LIKE '%Grove%';

-- Insert climate assessments with precise coordinates
INSERT INTO climate_risk_assessments (property_id, latitude, longitude, avg_temperature, avg_precipitation, temperature_increase_projection, precipitation_change_projection, drought_risk, flood_risk, wildfire_risk, extreme_events_count)
SELECT 
  p.id,
  CASE 
    WHEN p.address LIKE '%Los Angeles%' THEN 34.0522
    WHEN p.address LIKE '%San Jose%' THEN 37.3382
    WHEN p.address LIKE '%Napa%' THEN 38.2975
    WHEN p.address LIKE '%Oakland%' THEN 37.8044
    WHEN p.address LIKE '%Malibu%' THEN 34.0259
    WHEN p.address LIKE '%Sacramento%' THEN 38.5816
    WHEN p.address LIKE '%Miami%' THEN 25.7617
    WHEN p.address LIKE '%Orlando%' THEN 28.5383
    WHEN p.address LIKE '%Tampa%' THEN 27.9506
    WHEN p.address LIKE '%Jacksonville%' THEN 30.3322
    WHEN p.address LIKE '%Dallas%' THEN 32.7767
    WHEN p.address LIKE '%Houston%' THEN 29.7604
    WHEN p.address LIKE '%Austin%' THEN 30.2672
    WHEN p.address LIKE '%New York%' THEN 40.7128
    WHEN p.address LIKE '%Boston%' THEN 42.3601
    WHEN p.address LIKE '%Chicago%' THEN 41.8781
    WHEN p.address LIKE '%Kansas City%' THEN 39.0997
    ELSE 39.8283
  END as latitude,
  CASE 
    WHEN p.address LIKE '%Los Angeles%' THEN -118.2437
    WHEN p.address LIKE '%San Jose%' THEN -121.8863
    WHEN p.address LIKE '%Napa%' THEN -122.2869
    WHEN p.address LIKE '%Oakland%' THEN -122.2712
    WHEN p.address LIKE '%Malibu%' THEN -118.7798
    WHEN p.address LIKE '%Sacramento%' THEN -121.4944
    WHEN p.address LIKE '%Miami%' THEN -80.1918
    WHEN p.address LIKE '%Orlando%' THEN -81.3792
    WHEN p.address LIKE '%Tampa%' THEN -82.4572
    WHEN p.address LIKE '%Jacksonville%' THEN -81.6557
    WHEN p.address LIKE '%Dallas%' THEN -96.7970
    WHEN p.address LIKE '%Houston%' THEN -95.3698
    WHEN p.address LIKE '%Austin%' THEN -97.7431
    WHEN p.address LIKE '%New York%' THEN -74.0060
    WHEN p.address LIKE '%Boston%' THEN -71.0589
    WHEN p.address LIKE '%Chicago%' THEN -87.6298
    WHEN p.address LIKE '%Kansas City%' THEN -94.5786
    ELSE -77.0469
  END as longitude,
  CASE 
    WHEN p.address LIKE '%CA%' THEN 65 + random() * 15
    WHEN p.address LIKE '%FL%' THEN 75 + random() * 10
    WHEN p.address LIKE '%TX%' THEN 70 + random() * 15
    ELSE 50 + random() * 20
  END as avg_temperature,
  CASE 
    WHEN p.address LIKE '%CA%' THEN 15 + random() * 20
    WHEN p.address LIKE '%FL%' THEN 50 + random() * 15
    WHEN p.address LIKE '%TX%' THEN 35 + random() * 20
    ELSE 40 + random() * 15
  END as avg_precipitation,
  2.5 + random() * 2 as temperature_increase_projection,
  -10 + random() * 20 as precipitation_change_projection,
  CASE 
    WHEN p.address LIKE '%CA%' THEN 'extreme'
    WHEN p.address LIKE '%TX%' THEN 'high'
    WHEN p.address LIKE '%FL%' THEN 'moderate'
    ELSE 'low'
  END as drought_risk,
  CASE 
    WHEN p.address LIKE '%FL%' THEN 'extreme'
    WHEN p.address LIKE '%TX%' OR p.address LIKE '%Houston%' THEN 'high'
    ELSE 'low'
  END as flood_risk,
  CASE 
    WHEN p.address LIKE '%CA%' THEN 'extreme'
    WHEN p.address LIKE '%TX%' THEN 'moderate'
    ELSE 'low'
  END as wildfire_risk,
  CASE 
    WHEN p.address LIKE '%CA%' OR p.address LIKE '%FL%' THEN 8 + floor(random() * 5)
    WHEN p.address LIKE '%TX%' THEN 5 + floor(random() * 5)
    ELSE 2 + floor(random() * 3)
  END as extreme_events_count
FROM properties p
WHERE p.name NOT LIKE '%Grove%';