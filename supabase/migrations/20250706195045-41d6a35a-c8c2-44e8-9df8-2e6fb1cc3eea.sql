-- Add RLS Policies for new maintenance tables

-- RLS Policies for property access codes
CREATE POLICY "Maintenance staff can view access codes for assigned properties"
ON public.property_access_codes FOR SELECT
TO authenticated
USING (
  get_current_user_role() IN ('maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director')
  AND (
    -- Supervisors and above can see all
    get_current_user_role() IN ('maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director')
    OR
    -- Techs can only see codes for properties they have assignments to
    EXISTS (
      SELECT 1 FROM public.maintenance_requests mr
      WHERE mr.property_id = property_access_codes.property_id
      AND mr.assigned_to = auth.uid()
      AND mr.status IN ('scheduled', 'in_progress')
    )
  )
);

-- Only coordinators and directors can manage access codes
CREATE POLICY "Coordinators can manage access codes"
ON public.property_access_codes FOR ALL
TO authenticated
USING (get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director'))
WITH CHECK (get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director'));

-- RLS Policies for maintenance inventory
CREATE POLICY "Maintenance staff can view inventory"
ON public.maintenance_inventory FOR SELECT
TO authenticated
USING (get_current_user_role() IN ('maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director'));

CREATE POLICY "Coordinators can manage inventory"
ON public.maintenance_inventory FOR ALL
TO authenticated
USING (get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director'))
WITH CHECK (get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director'));

-- RLS Policies for request approvals
CREATE POLICY "Maintenance staff can view relevant approvals"
ON public.maintenance_request_approvals FOR SELECT
TO authenticated
USING (
  get_current_user_role() IN ('maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director')
  AND (
    requested_by = auth.uid() -- Can see own requests
    OR approver_id = auth.uid() -- Can see requests they need to approve
    OR get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director') -- Coordinators/directors see all
  )
);

CREATE POLICY "Maintenance techs can create approval requests"
ON public.maintenance_request_approvals FOR INSERT
TO authenticated
WITH CHECK (
  get_current_user_role() IN ('maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director')
  AND requested_by = auth.uid()
);

CREATE POLICY "Coordinators and directors can update approvals"
ON public.maintenance_request_approvals FOR UPDATE
TO authenticated
USING (get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director'))
WITH CHECK (get_current_user_role() IN ('maintenance_coordinator', 'maintenance_director'));

-- RLS Policies for inventory usage
CREATE POLICY "Maintenance staff can view inventory usage"
ON public.maintenance_inventory_usage FOR SELECT
TO authenticated
USING (get_current_user_role() IN ('maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director'));

CREATE POLICY "Maintenance staff can record inventory usage"
ON public.maintenance_inventory_usage FOR INSERT
TO authenticated
WITH CHECK (
  get_current_user_role() IN ('maintenance_tech', 'maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director')
  AND used_by = auth.uid()
);

-- Update triggers for updated_at columns
CREATE TRIGGER update_property_access_codes_updated_at
  BEFORE UPDATE ON public.property_access_codes
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_maintenance_inventory_updated_at
  BEFORE UPDATE ON public.maintenance_inventory
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_maintenance_request_approvals_updated_at
  BEFORE UPDATE ON public.maintenance_request_approvals
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();