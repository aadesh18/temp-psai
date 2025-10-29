import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Plus, Wrench } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import NewRequestForm from '../components/request/NewRequestForm';
import RequestsList from '../components/request/RequestsList';
import EmptyState from '../components/EmptyState';

interface TenantProfile {
  id: string;
  property_id: string;
  unit_number: string;
}

interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  created_at: string;
  type: string;
  category: string;
}

interface TenantRequestTabProps {
  tenantProfile: TenantProfile;
}

const TenantRequestTab: React.FC<TenantRequestTabProps> = ({ tenantProfile }) => {
  const [showNewRequest, setShowNewRequest] = useState(false);
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('🔄 TenantRequestTab useEffect triggered', { tenantProfileId: tenantProfile.id });
    loadRequests();
  }, [tenantProfile.id]);

  const loadRequests = async () => {
    console.log('📋 Loading requests for tenant profile:', tenantProfile.id);
    try {
      const { data, error } = await supabase
        .from('maintenance_requests')
        .select('*')
        .eq('tenant_profile_id', tenantProfile.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      console.log('✅ Requests loaded successfully:', data?.length || 0);
      setRequests(data || []);
    } catch (error) {
      console.error('Error loading requests:', error);
      toast.error('Failed to load maintenance requests');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitRequest = async (requestData: {
    title: string;
    description: string;
    category: string;
    priority: string;
  }) => {
    try {
      console.log('Submitting request:', requestData);
      console.log('Tenant profile:', tenantProfile);

      const { data: user, error: userError } = await supabase.auth.getUser();
      if (userError) {
        console.error('Auth error:', userError);
        toast.error('Authentication error. Please try logging in again.');
        return;
      }

      const { data, error } = await supabase
        .from('maintenance_requests')
        .insert({
          tenant_profile_id: tenantProfile.id,
          property_id: tenantProfile.property_id,
          unit_number: tenantProfile.unit_number,
          title: requestData.title,
          description: requestData.description,
          type: requestData.category as any,
          category: requestData.category as any,
          priority: requestData.priority as any,
          status: 'pending' as any,
          requested_by: user.user?.id || null,
          client_type: 'propertyshield',
          request_source: 'tenant_app'
        })
        .select('*')
        .single();

      if (error) {
        console.error('Database error:', error);
        toast.error(`Failed to submit maintenance request: ${error.message}`);
        return;
      }

      console.log('Request created successfully:', data);
      toast.success('Maintenance request submitted successfully!');
      setShowNewRequest(false);
      loadRequests();
    } catch (error) {
      console.error('Error submitting request:', error);
      toast.error('Failed to submit maintenance request. Please try again.');
    }
  };

  return (
    <div className="space-y-4 py-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Maintenance Requests</h2>
        <Button
          onClick={() => setShowNewRequest(true)}
          size="sm"
          className="gap-2 bg-primary hover:bg-primary/90 text-white"
        >
          <Plus className="h-4 w-4" />
          New Request
        </Button>
      </div>

      {/* New Request Form */}
      {showNewRequest && (
        <NewRequestForm
          tenantProfile={tenantProfile}
          propertyId={tenantProfile.property_id}
          unitNumber={tenantProfile.unit_number}
          onSubmit={handleSubmitRequest}
          onCancel={() => setShowNewRequest(false)}
        />
      )}

      {/* Requests List or Empty State */}
      {!loading && requests.length === 0 && !showNewRequest ? (
        <EmptyState
          icon={Wrench}
          title="No Maintenance Requests"
          description="You haven't submitted any maintenance requests yet. Click the button above to create your first request."
          action={{
            label: "Create First Request",
            onClick: () => setShowNewRequest(true)
          }}
        />
      ) : (
        <RequestsList requests={requests} loading={loading} />
      )}
    </div>
  );
};

export default TenantRequestTab;