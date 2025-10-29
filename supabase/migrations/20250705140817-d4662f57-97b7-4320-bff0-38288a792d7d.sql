-- Add RLS policies for vendor field service tables (fixed version)

-- Time entries: vendors can only see their own entries
CREATE POLICY "Vendor techs can view their own time entries" 
ON public.vendor_time_entries 
FOR SELECT 
USING (vendor_tech_id = auth.uid());

CREATE POLICY "Vendor techs can insert their own time entries" 
ON public.vendor_time_entries 
FOR INSERT 
WITH CHECK (vendor_tech_id = auth.uid());

CREATE POLICY "Vendor admins can view their team's time entries" 
ON public.vendor_time_entries 
FOR SELECT 
USING (
  get_current_user_role() IN ('vendor_admin', 'vendor_manager') OR
  get_current_user_role() IN ('admin', 'manager')
);

-- Property assignments: vendors can see their assigned properties
CREATE POLICY "Vendors can view their property assignments" 
ON public.vendor_property_assignments 
FOR SELECT 
USING (
  vendor_id = auth.uid() OR 
  get_current_user_role() IN ('admin', 'manager', 'vendor_admin', 'vendor_manager')
);

CREATE POLICY "Admins can manage property assignments" 
ON public.vendor_property_assignments 
FOR ALL 
USING (get_current_user_role() IN ('admin', 'manager'));

-- RFIs: visible to all vendors and property managers
CREATE POLICY "Authenticated users can view RFIs" 
ON public.work_order_rfis 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Property managers can create RFIs" 
ON public.work_order_rfis 
FOR INSERT 
WITH CHECK (get_current_user_role() IN ('admin', 'manager'));

CREATE POLICY "Property managers can update RFIs" 
ON public.work_order_rfis 
FOR UPDATE 
USING (get_current_user_role() IN ('admin', 'manager'));

-- RFI responses: vendors can create and see their own responses
CREATE POLICY "Vendors can view RFI responses" 
ON public.vendor_rfi_responses 
FOR SELECT 
USING (
  vendor_id = auth.uid() OR 
  get_current_user_role() IN ('admin', 'manager')
);

CREATE POLICY "Vendors can create RFI responses" 
ON public.vendor_rfi_responses 
FOR INSERT 
WITH CHECK (vendor_id = auth.uid() AND get_current_user_role() IN ('vendor', 'vendor_admin', 'vendor_tech', 'vendor_manager'));

CREATE POLICY "Vendors can update their own RFI responses" 
ON public.vendor_rfi_responses 
FOR UPDATE 
USING (vendor_id = auth.uid());

-- Job notes: vendors can create and view notes for their assigned work orders
CREATE POLICY "Vendor techs can view job notes for assigned work orders" 
ON public.vendor_job_notes 
FOR SELECT 
USING (
  vendor_tech_id = auth.uid() OR
  get_current_user_role() IN ('admin', 'manager') OR
  (is_private = false AND EXISTS (
    SELECT 1 FROM maintenance_requests 
    WHERE id = work_order_id AND assigned_vendor = auth.uid()
  ))
);

CREATE POLICY "Vendor techs can create job notes" 
ON public.vendor_job_notes 
FOR INSERT 
WITH CHECK (vendor_tech_id = auth.uid());

CREATE POLICY "Vendor techs can update their own job notes" 
ON public.vendor_job_notes 
FOR UPDATE 
USING (vendor_tech_id = auth.uid());

-- Create triggers for updated_at timestamps
CREATE TRIGGER update_work_order_rfis_updated_at
  BEFORE UPDATE ON public.work_order_rfis
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER update_vendor_job_notes_updated_at
  BEFORE UPDATE ON public.vendor_job_notes
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();