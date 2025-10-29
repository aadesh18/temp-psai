-- Create tenant_messages table for property announcements and updates
CREATE TABLE IF NOT EXISTS public.tenant_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID REFERENCES public.properties(id) ON DELETE CASCADE,
  pm_company_id UUID REFERENCES public.property_management_companies(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('announcement', 'maintenance', 'event', 'alert')),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  image_url TEXT,
  action_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ,
  created_by UUID REFERENCES auth.users(id)
);

-- Create tenant_message_reads table for tracking read status
CREATE TABLE IF NOT EXISTS public.tenant_message_reads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id UUID REFERENCES public.tenant_messages(id) ON DELETE CASCADE NOT NULL,
  tenant_id UUID REFERENCES public.tenant_profiles(id) ON DELETE CASCADE NOT NULL,
  read_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(message_id, tenant_id)
);

-- Enable RLS
ALTER TABLE public.tenant_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tenant_message_reads ENABLE ROW LEVEL SECURITY;

-- RLS Policies for tenant_messages
CREATE POLICY "Tenants can view messages for their property"
  ON public.tenant_messages
  FOR SELECT
  USING (
    property_id IN (
      SELECT property_id FROM public.tenant_profiles 
      WHERE user_id = auth.uid() AND is_active = true
    )
    AND (expires_at IS NULL OR expires_at > NOW())
  );

CREATE POLICY "Property managers can manage messages"
  ON public.tenant_messages
  FOR ALL
  USING (
    pm_company_id IN (
      SELECT pm_company_id FROM public.tenant_profiles 
      WHERE user_id = auth.uid()
    )
    OR get_current_user_role() IN ('admin', 'manager')
  );

-- RLS Policies for tenant_message_reads
CREATE POLICY "Tenants can manage their own read status"
  ON public.tenant_message_reads
  FOR ALL
  USING (
    tenant_id IN (
      SELECT id FROM public.tenant_profiles 
      WHERE user_id = auth.uid()
    )
  );

-- Create indexes for performance
CREATE INDEX idx_tenant_messages_property ON public.tenant_messages(property_id);
CREATE INDEX idx_tenant_messages_created ON public.tenant_messages(created_at DESC);
CREATE INDEX idx_tenant_message_reads_tenant ON public.tenant_message_reads(tenant_id);
CREATE INDEX idx_tenant_message_reads_message ON public.tenant_message_reads(message_id);

-- Enable realtime for tenant_messages
ALTER PUBLICATION supabase_realtime ADD TABLE public.tenant_messages;