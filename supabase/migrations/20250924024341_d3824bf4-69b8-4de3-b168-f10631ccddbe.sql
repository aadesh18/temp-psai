-- Fix RLS enabled tables with no policies
-- Add RLS policies for tables that have RLS enabled but no policies defined

-- 1. Risk Alerts - Allow property access based users and admins to manage
CREATE POLICY "Users can view risk alerts for their properties" 
ON public.risk_alerts 
FOR SELECT 
USING (
  user_has_property_access(property_id) OR 
  get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role])
);

CREATE POLICY "Admins can manage risk alerts" 
ON public.risk_alerts 
FOR ALL 
USING (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]))
WITH CHECK (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]));

-- 2. AI Dispatch Logs - System and admin access only
CREATE POLICY "Admins can view AI dispatch logs" 
ON public.ai_dispatch_logs 
FOR SELECT 
USING (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "System can manage AI dispatch logs" 
ON public.ai_dispatch_logs 
FOR ALL 
USING (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]))
WITH CHECK (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]));

-- 3. Documents - Property-based access and ownership
CREATE POLICY "Users can view documents for their properties" 
ON public.documents 
FOR SELECT 
USING (
  user_has_property_access(property_id) OR 
  uploaded_by = auth.uid() OR
  get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role])
);

CREATE POLICY "Users can upload documents for their properties" 
ON public.documents 
FOR INSERT 
WITH CHECK (
  user_has_property_access(property_id) OR 
  get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role])
);

CREATE POLICY "Users can update their own documents" 
ON public.documents 
FOR UPDATE 
USING (
  uploaded_by = auth.uid() OR
  get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role])
)
WITH CHECK (
  uploaded_by = auth.uid() OR
  get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role])
);

CREATE POLICY "Admins can delete documents" 
ON public.documents 
FOR DELETE 
USING (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]));

-- 4. Risk Factors - Property-based access
CREATE POLICY "Users can view risk factors for their properties" 
ON public.risk_factors 
FOR SELECT 
USING (
  user_has_property_access(property_id) OR 
  get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role])
);

CREATE POLICY "Admins can manage risk factors" 
ON public.risk_factors 
FOR ALL 
USING (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]))
WITH CHECK (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]));

-- 5. Tenant App Configs - Admin management only
CREATE POLICY "Admins can manage tenant app configs" 
ON public.tenant_app_configs 
FOR ALL 
USING (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]))
WITH CHECK (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]));

CREATE POLICY "Users can view tenant app configs" 
ON public.tenant_app_configs 
FOR SELECT 
USING (
  get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role, 'tenant'::user_role]) OR
  auth.uid() IS NOT NULL
);

-- 6. Emergency Steps - Property-based access
CREATE POLICY "Users can view emergency steps for accessible emergency plans" 
ON public.emergency_steps 
FOR SELECT 
USING (
  get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]) OR
  EXISTS (
    SELECT 1 FROM emergency_plans ep 
    WHERE ep.id = emergency_steps.emergency_plan_id 
    AND user_has_property_access(ep.property_id)
  )
);

CREATE POLICY "Admins can manage emergency steps" 
ON public.emergency_steps 
FOR ALL 
USING (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]))
WITH CHECK (get_current_user_role() = ANY(ARRAY['admin'::user_role, 'manager'::user_role]));