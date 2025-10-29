-- Create weather-related tables for NOAA integration

-- Property weather data table
CREATE TABLE public.property_weather_data (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL,
  temperature DECIMAL(5,2),
  humidity DECIMAL(5,2),
  wind_speed DECIMAL(5,2),
  wind_direction INTEGER,
  pressure DECIMAL(7,2),
  precipitation DECIMAL(5,2),
  conditions TEXT,
  recorded_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Property weather alerts table
CREATE TABLE public.property_weather_alerts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL,
  alert_id TEXT NOT NULL,
  alert_type TEXT NOT NULL,
  severity TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  effective_at TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE,
  urgency TEXT,
  certainty TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Weather stations table
CREATE TABLE public.weather_stations (
  id TEXT NOT NULL PRIMARY KEY,
  name TEXT NOT NULL,
  latitude DECIMAL(10,8) NOT NULL,
  longitude DECIMAL(11,8) NOT NULL,
  elevation DECIMAL(8,2),
  state TEXT,
  county TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Climate risk assessments table
CREATE TABLE public.climate_risk_assessments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL,
  latitude DECIMAL(10,8) NOT NULL,
  longitude DECIMAL(11,8) NOT NULL,
  avg_temperature DECIMAL(5,2),
  avg_precipitation DECIMAL(6,2),
  extreme_events_count INTEGER DEFAULT 0,
  temperature_increase_projection DECIMAL(4,2),
  precipitation_change_projection DECIMAL(6,2),
  sea_level_rise_projection DECIMAL(4,2),
  drought_risk TEXT CHECK (drought_risk IN ('low', 'moderate', 'high', 'extreme')),
  flood_risk TEXT CHECK (flood_risk IN ('low', 'moderate', 'high', 'extreme')),
  wildfire_risk TEXT CHECK (wildfire_risk IN ('low', 'moderate', 'high', 'extreme')),
  assessment_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Hurricane tracking table
CREATE TABLE public.hurricane_tracks (
  id TEXT NOT NULL PRIMARY KEY,
  name TEXT NOT NULL,
  category INTEGER,
  current_latitude DECIMAL(10,8),
  current_longitude DECIMAL(11,8),
  current_wind_speed DECIMAL(5,2),
  current_pressure DECIMAL(7,2),
  track_data JSONB,
  forecast_data JSONB,
  is_active BOOLEAN DEFAULT true,
  last_updated TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.property_weather_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_weather_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weather_stations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.climate_risk_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hurricane_tracks ENABLE ROW LEVEL SECURITY;

-- Create policies for property weather data
CREATE POLICY "Users can view weather data for their properties" 
ON public.property_weather_data 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.property_assignments 
    WHERE property_id = property_weather_data.property_id 
    AND user_id = auth.uid()
  ) OR public.get_current_user_role() IN ('admin', 'manager')
);

CREATE POLICY "Users can insert weather data for their properties" 
ON public.property_weather_data 
FOR INSERT 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.property_assignments 
    WHERE property_id = property_weather_data.property_id 
    AND user_id = auth.uid()
  ) OR public.get_current_user_role() IN ('admin', 'manager')
);

-- Create policies for weather alerts
CREATE POLICY "Users can view weather alerts for their properties" 
ON public.property_weather_alerts 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.property_assignments 
    WHERE property_id = property_weather_alerts.property_id 
    AND user_id = auth.uid()
  ) OR public.get_current_user_role() IN ('admin', 'manager')
);

CREATE POLICY "Users can insert weather alerts for their properties" 
ON public.property_weather_alerts 
FOR INSERT 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.property_assignments 
    WHERE property_id = property_weather_alerts.property_id 
    AND user_id = auth.uid()
  ) OR public.get_current_user_role() IN ('admin', 'manager')
);

-- Create policies for weather stations (public read access)
CREATE POLICY "Anyone can view weather stations" 
ON public.weather_stations 
FOR SELECT 
USING (true);

-- Create policies for climate risk assessments
CREATE POLICY "Users can view climate assessments for their properties" 
ON public.climate_risk_assessments 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.property_assignments 
    WHERE property_id = climate_risk_assessments.property_id 
    AND user_id = auth.uid()
  ) OR public.get_current_user_role() IN ('admin', 'manager')
);

-- Create policies for hurricane tracks (public read access for safety)
CREATE POLICY "Anyone can view hurricane tracks" 
ON public.hurricane_tracks 
FOR SELECT 
USING (true);

-- Create indexes for performance
CREATE INDEX idx_property_weather_data_property_id ON public.property_weather_data(property_id);
CREATE INDEX idx_property_weather_data_recorded_at ON public.property_weather_data(recorded_at DESC);

CREATE INDEX idx_property_weather_alerts_property_id ON public.property_weather_alerts(property_id);
CREATE INDEX idx_property_weather_alerts_active ON public.property_weather_alerts(is_active, expires_at);

CREATE INDEX idx_weather_stations_location ON public.weather_stations(latitude, longitude);

CREATE INDEX idx_climate_risk_assessments_property_id ON public.climate_risk_assessments(property_id);
CREATE INDEX idx_climate_risk_assessments_location ON public.climate_risk_assessments(latitude, longitude);

CREATE INDEX idx_hurricane_tracks_active ON public.hurricane_tracks(is_active, last_updated);

-- Create triggers for updated_at timestamps
CREATE TRIGGER update_property_weather_data_updated_at
  BEFORE UPDATE ON public.property_weather_data
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_property_weather_alerts_updated_at
  BEFORE UPDATE ON public.property_weather_alerts
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_weather_stations_updated_at
  BEFORE UPDATE ON public.weather_stations
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_climate_risk_assessments_updated_at
  BEFORE UPDATE ON public.climate_risk_assessments
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();