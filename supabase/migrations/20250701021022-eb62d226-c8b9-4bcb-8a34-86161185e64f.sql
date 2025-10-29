
-- Create enum for supported languages (top languages in the U.S.)
CREATE TYPE public.language_code AS ENUM (
  'en', -- English (default)
  'es', -- Spanish
  'zh', -- Chinese (Simplified)
  'fr', -- French
  'de', -- German
  'ar', -- Arabic
  'ko', -- Korean
  'vi'  -- Vietnamese
);

-- Add preferred_language column to profiles table
ALTER TABLE public.profiles 
ADD COLUMN preferred_language language_code DEFAULT 'en' NOT NULL;

-- Create table for emergency alert translations
CREATE TABLE public.emergency_alert_translations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  alert_type TEXT NOT NULL, -- 'fire', 'flood', 'power', etc.
  language_code language_code NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(alert_type, language_code)
);

-- Enable RLS on translations table
ALTER TABLE public.emergency_alert_translations ENABLE ROW LEVEL SECURITY;

-- Policy to allow all authenticated users to read translations
CREATE POLICY "Authenticated users can read alert translations" 
ON public.emergency_alert_translations 
FOR SELECT 
TO authenticated 
USING (true);

-- Policy to allow admins to manage translations
CREATE POLICY "Admins can manage alert translations" 
ON public.emergency_alert_translations 
FOR ALL 
TO authenticated 
USING (public.get_current_user_role() IN ('admin', 'manager'))
WITH CHECK (public.get_current_user_role() IN ('admin', 'manager'));

-- Insert default English translations for existing alert types
INSERT INTO public.emergency_alert_translations (alert_type, language_code, title, message) VALUES
('fire', 'en', 'Fire Alert', '🚨 FIRE EMERGENCY: Please evacuate immediately via the nearest exit. Do not use elevators. Proceed to the designated assembly area.'),
('flood', 'en', 'Flood Alert', '🌊 FLOOD ALERT: Water detected in building. Avoid affected areas and move to higher floors if necessary.'),
('power', 'en', 'Power Outage Alert', '⚡ POWER OUTAGE: Building power is currently out. Emergency lighting is active. Please remain calm.'),
('weather', 'en', 'Severe Weather Alert', '🌪️ SEVERE WEATHER: Take shelter immediately. Stay away from windows and exterior walls.'),
('security', 'en', 'Security Alert', '🔒 SECURITY ALERT: Please remain in your units and lock your doors. Do not open for unknown individuals.'),
('maintenance', 'en', 'Maintenance Alert', '🔧 MAINTENANCE ALERT: Emergency maintenance in progress. Please avoid the affected areas.'),
('drill', 'en', 'Emergency Drill', '📋 EMERGENCY DRILL: This is a scheduled emergency drill. Please follow evacuation procedures.'),
('vendor', 'en', 'Vendor Alert', '👷 VENDOR ALERT: Authorized personnel are working in the building. Please follow posted instructions.'),
('insurance', 'en', 'Insurance Alert', '🛡️ INSURANCE MATTER: Important insurance-related information. Please review the details below.'),
('other', 'en', 'General Alert', '⚠️ ALERT: Important information regarding your property. Please read carefully.');

-- Insert Spanish translations
INSERT INTO public.emergency_alert_translations (alert_type, language_code, title, message) VALUES
('fire', 'es', 'Alerta de Incendio', '🚨 EMERGENCIA DE INCENDIO: Evacúe inmediatamente por la salida más cercana. No use ascensores. Diríjase al área de reunión designada.'),
('flood', 'es', 'Alerta de Inundación', '🌊 ALERTA DE INUNDACIÓN: Se detectó agua en el edificio. Evite las áreas afectadas y muévase a pisos más altos si es necesario.'),
('power', 'es', 'Alerta de Corte de Energía', '⚡ CORTE DE ENERGÍA: El edificio está sin electricidad. La iluminación de emergencia está activa. Mantenga la calma.'),
('weather', 'es', 'Alerta de Clima Severo', '🌪️ CLIMA SEVERO: Busque refugio inmediatamente. Manténgase alejado de ventanas y paredes exteriores.'),
('security', 'es', 'Alerta de Seguridad', '🔒 ALERTA DE SEGURIDAD: Permanezca en su unidad y cierre las puertas con llave. No abra a personas desconocidas.'),
('maintenance', 'es', 'Alerta de Mantenimiento', '🔧 ALERTA DE MANTENIMIENTO: Mantenimiento de emergencia en progreso. Evite las áreas afectadas.'),
('drill', 'es', 'Simulacro de Emergencia', '📋 SIMULACRO DE EMERGENCIA: Este es un simulacro de emergencia programado. Siga los procedimientos de evacuación.'),
('vendor', 'es', 'Alerta de Proveedor', '👷 ALERTA DE PROVEEDOR: Personal autorizado está trabajando en el edificio. Siga las instrucciones publicadas.'),
('insurance', 'es', 'Alerta de Seguro', '🛡️ ASUNTO DE SEGURO: Información importante relacionada con seguros. Revise los detalles a continuación.'),
('other', 'es', 'Alerta General', '⚠️ ALERTA: Información importante sobre su propiedad. Lea cuidadosamente.');

-- Insert Chinese (Simplified) translations
INSERT INTO public.emergency_alert_translations (alert_type, language_code, title, message) VALUES
('fire', 'zh', '火灾警报', '🚨 火灾紧急情况：请立即从最近的出口疏散。请勿使用电梯。前往指定集合区域。'),
('flood', 'zh', '洪水警报', '🌊 洪水警报：建筑物内检测到积水。避开受影响区域，必要时转移到更高楼层。'),
('power', 'zh', '停电警报', '⚡ 停电：建筑物目前断电。应急照明已启动。请保持冷静。'),
('weather', 'zh', '恶劣天气警报', '🌪️ 恶劣天气：请立即寻求庇护。远离窗户和外墙。'),
('security', 'zh', '安全警报', '🔒 安全警报：请留在您的单元内并锁好门。不要为陌生人开门。'),
('maintenance', 'zh', '维护警报', '🔧 维护警报：紧急维护正在进行中。请避开受影响区域。'),
('drill', 'zh', '紧急演习', '📋 紧急演习：这是计划的紧急演习。请遵循疏散程序。'),
('vendor', 'zh', '供应商警报', '👷 供应商警报：授权人员正在建筑物内工作。请遵循张贴的说明。'),
('insurance', 'zh', '保险警报', '🛡️ 保险事项：重要的保险相关信息。请查看以下详细信息。'),
('other', 'zh', '一般警报', '⚠️ 警报：关于您物业的重要信息。请仔细阅读。');

-- Add trigger to update updated_at column
CREATE OR REPLACE FUNCTION public.handle_updated_at_translations()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER handle_updated_at_translations
  BEFORE UPDATE ON public.emergency_alert_translations
  FOR EACH ROW EXECUTE PROCEDURE public.handle_updated_at_translations();
