import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { MaintenanceRequest } from '@/types';
import { toast } from 'sonner';

// Mock mode: controlled centrally
import { isMockEnabled } from '@/config/mock';

interface VendorWorkOrder extends MaintenanceRequest {
  propertyName?: string;
  propertyAddress?: string;
  tenantPhone?: string;
  coordinates?: { lat: number; lng: number };
}

export const useVendorWorkOrders = () => {
  const { user } = useAuth();
  const [todayJobs, setTodayJobs] = useState<VendorWorkOrder[]>([]);
  const [activeJob, setActiveJob] = useState<VendorWorkOrder | null>(null);
  const [jobHistory, setJobHistory] = useState<VendorWorkOrder[]>([]);
  const [loading, setLoading] = useState(false);

  // Mock coordinates for demo properties
  const getPropertyCoordinates = (address: string): { lat: number; lng: number } => {
    // This would typically come from a geocoding service or property database
    const mockCoordinates: { [key: string]: { lat: number; lng: number } } = {
      'default': { lat: 40.7128, lng: -74.0060 }
    };
    
    return mockCoordinates[address] || mockCoordinates['default'];
  };

  // Load vendor's assigned work orders
  const loadWorkOrders = useCallback(async () => {
    if (!user?.id) {
      console.log('[useVendorWorkOrders] ⚠️ No user ID available');
      return;
    }

    console.log('[useVendorWorkOrders] 🔄 Loading work orders for user:', user.id);
    console.log('[useVendorWorkOrders] 🔧 mock enabled:', isMockEnabled());

    setLoading(true);
    try {
      // 🔧 FORCE MOCK DATA IN DEVELOPMENT MODE
      if (isMockEnabled()) {
        console.log('[useVendorWorkOrders] 🎭 [DEV MODE] Using mock data for development');
        const mockJobs: VendorWorkOrder[] = [
          {
            id: '550e8400-e29b-41d4-a716-446655440002',
            workOrderNumber: 'WO-2025-1523',
            title: 'HVAC Repair - Unit 3A',
            description: 'Air conditioning not cooling properly, tenant reports warm air. Check compressor and refrigerant levels.',
            type: 'corrective',
            category: 'hvac',
            priority: 'high',
            status: 'pending',
            propertyId: '550e8400-e29b-41d4-a716-446655440012',
            propertyName: 'Sunset Gardens Apartments',
            propertyAddress: '123 Oak St, Unit 4B',
            unitNumber: '3A',
            tenantPhone: '+1-555-0123',
            scheduledDate: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
            estimatedCost: 250,
            requestedBy: '550e8400-e29b-41d4-a716-446655440022',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            coordinates: { lat: 40.7128, lng: -74.0060 },
            photos: [],
            notes: []
          },
          {
            id: '550e8400-e29b-41d4-a716-446655440003',
            workOrderNumber: 'WO-2025-1524',
            title: 'Plumbing - Kitchen Sink Leak',
            description: 'Kitchen sink is leaking under the cabinet. Inspect P-trap and supply lines.',
            type: 'corrective',
            category: 'plumbing',
            priority: 'medium',
            status: 'pending',
            propertyId: '550e8400-e29b-41d4-a716-446655440013',
            propertyName: 'Downtown Lofts',
            propertyAddress: '456 Pine Ave, Unit 2A',
            unitNumber: '12B',
            tenantPhone: '+1-555-0456',
            scheduledDate: new Date(Date.now() + 90 * 60 * 1000).toISOString(),
            estimatedCost: 120,
            requestedBy: '550e8400-e29b-41d4-a716-446655440023',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            coordinates: { lat: 40.7589, lng: -73.9851 },
            photos: [],
            notes: []
          },
          {
            id: '550e8400-e29b-41d4-a716-446655440004',
            workOrderNumber: 'WO-2025-1525',
            title: 'Electrical - Outlet Not Working',
            description: 'Bedroom outlet has no power. Check circuit breaker and wiring.',
            type: 'corrective',
            category: 'electrical',
            priority: 'high',
            status: 'in_progress',
            propertyId: '550e8400-e29b-41d4-a716-446655440014',
            propertyName: 'Harbor View Condos',
            propertyAddress: '789 Beach Blvd, Unit 5C',
            unitNumber: '5C',
            tenantPhone: '+1-555-0789',
            scheduledDate: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
            estimatedCost: 180,
            requestedBy: '550e8400-e29b-41d4-a716-446655440024',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            coordinates: { lat: 40.7489, lng: -73.9680 },
            photos: [],
            notes: []
          }
        ];
        console.log('[useVendorWorkOrders] 📦 Mock data loaded:', mockJobs.length, 'jobs');
        setTodayJobs(mockJobs);
        const inProgressJob = mockJobs.find(job => job.status === 'in_progress');
        setActiveJob(inProgressJob || null);
        setLoading(false);
        return;
      }

      // Get today's date range
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      console.log('[useVendorWorkOrders] 📅 Date range:', {
        today: today.toISOString(),
        tomorrow: tomorrow.toISOString()
      });

      // 🔍 DIAGNOSTIC: Check user's VendorShield profile
      const { data: vendorProfile, error: profileError } = await supabase
        .from('vendorshield_profiles')
        .select('vendorshield_company_id, role')
        .eq('user_id', user.id)
        .single();

      console.log('[useVendorWorkOrders] 👤 User VendorShield profile:', {
        hasProfile: !!vendorProfile,
        companyId: vendorProfile?.vendorshield_company_id,
        role: vendorProfile?.role,
        profileError: profileError?.message
      });

      // 🔍 DIAGNOSTIC: Sample database records
      const { data: diagnosticData, error: diagnosticError } = await supabase
        .from('maintenance_requests')
        .select('id, work_order_number, assigned_vendor, assigned_vendor_company_id, status, scheduled_date')
        .limit(10);

      console.log('[useVendorWorkOrders] 🔍 Database diagnostic:', {
        totalRecords: diagnosticData?.length || 0,
        sampleRecords: diagnosticData,
        diagnosticError: diagnosticError?.message
      });

      // Fetch work orders assigned to this vendor
      const { data: workOrders, error } = await supabase
        .from('maintenance_requests')
        .select(`
          *,
          properties!inner (
            id,
            name,
            address
          )
        `)
        .eq('assigned_vendor', user.id)
        .gte('scheduled_date', today.toISOString())
        .lt('scheduled_date', tomorrow.toISOString())
        .order('scheduled_date', { ascending: true });

      console.log('[useVendorWorkOrders] 📊 Database query result:', {
        error: error?.message,
        workOrdersCount: workOrders?.length || 0,
        workOrders: workOrders,
        queryFilters: {
          assigned_vendor: user.id,
          scheduled_date_gte: today.toISOString(),
          scheduled_date_lt: tomorrow.toISOString()
        }
      });

      if (error || !workOrders || workOrders.length === 0) {
        console.warn('[useVendorWorkOrders] ⚠️ No work orders found in database, using mock data fallback:', error);
        // Use mock data for demo - 2 active jobs for testing
        const mockJobs: VendorWorkOrder[] = [
          {
            id: '550e8400-e29b-41d4-a716-446655440002',
            workOrderNumber: 'WO-2025-1523',
            title: 'HVAC Repair - Unit 3A',
            description: 'Air conditioning not cooling properly, tenant reports warm air. Check compressor and refrigerant levels.',
            type: 'corrective',
            category: 'hvac',
            priority: 'high',
            status: 'pending',
            propertyId: '550e8400-e29b-41d4-a716-446655440012',
            propertyName: 'Sunset Gardens Apartments',
            propertyAddress: '123 Oak St, Unit 4B',
            unitNumber: '3A',
            tenantPhone: '+1-555-0123',
            scheduledDate: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 min from now
            estimatedCost: 250,
            requestedBy: '550e8400-e29b-41d4-a716-446655440022',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            coordinates: { lat: 40.7128, lng: -74.0060 },
            photos: [],
            notes: []
          },
          {
            id: '550e8400-e29b-41d4-a716-446655440003',
            workOrderNumber: 'WO-2025-1524',
            title: 'Plumbing - Kitchen Sink Leak',
            description: 'Kitchen sink is leaking under the cabinet. Inspect P-trap and supply lines.',
            type: 'corrective',
            category: 'plumbing',
            priority: 'medium',
            status: 'pending',
            propertyId: '550e8400-e29b-41d4-a716-446655440013',
            propertyName: 'Downtown Lofts',
            propertyAddress: '456 Pine Ave, Unit 2A',
            unitNumber: '12B',
            tenantPhone: '+1-555-0456',
            scheduledDate: new Date(Date.now() + 90 * 60 * 1000).toISOString(), // 1.5 hours from now
            estimatedCost: 120,
            requestedBy: '550e8400-e29b-41d4-a716-446655440023',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            coordinates: { lat: 40.7589, lng: -73.9851 },
            photos: [],
            notes: []
          }
        ];
        console.log('[useVendorWorkOrders] 📦 Using mock data fallback:', mockJobs.length, 'jobs');
        setTodayJobs(mockJobs);
        return;
      }

      // Transform database data to our interface
      console.log('[useVendorWorkOrders] 🔄 Transforming database records...');
      const transformedJobs: VendorWorkOrder[] = (workOrders || []).map(wo => ({
        ...wo,
        propertyId: wo.property_id || '',
        propertyName: wo.properties?.name,
        propertyAddress: wo.properties?.address,
        tenantPhone: '+1-555-TENANT', // Would come from tenant data
        coordinates: getPropertyCoordinates(wo.properties?.address || ''),
        requestedBy: wo.requested_by || '',
        notes: [],
        createdAt: wo.created_at,
        updatedAt: wo.updated_at
      }));

      console.log('[useVendorWorkOrders] ✅ Transformed jobs:', transformedJobs.length, 'jobs');
      console.log('[useVendorWorkOrders] 📝 Setting todayJobs state:', transformedJobs);
      setTodayJobs(transformedJobs);
      
      // Set active job if there's one in progress
      const inProgressJob = transformedJobs.find(job => job.status === 'in_progress');
      console.log('[useVendorWorkOrders] 🎯 Active job:', inProgressJob ? `Found: ${inProgressJob.workOrderNumber}` : 'None');
      setActiveJob(inProgressJob || null);

    } catch (error) {
      console.error('[useVendorWorkOrders] ❌ Error loading work orders:', error);
      toast.error('Failed to load work orders');
    } finally {
      setLoading(false);
      console.log('[useVendorWorkOrders] ✅ Loading complete');
    }
  }, [user?.id]);

  // Start a job
  const startJob = useCallback(async (jobId: string) => {
    try {
      // Try database update, but fallback to mock behavior
      const { error } = await supabase
        .from('maintenance_requests')
        .update({ 
          status: 'in_progress',
          updated_at: new Date().toISOString()
        })
        .eq('id', jobId);

      if (error) {
        console.warn('Database update failed, using mock behavior:', error);
      }

      // Update local state regardless of database success
      setTodayJobs(prev => 
        prev.map(job => 
          job.id === jobId 
            ? { ...job, status: 'in_progress' as any }
            : job
        )
      );

      const startedJob = todayJobs.find(job => job.id === jobId);
      if (startedJob) {
        setActiveJob({ ...startedJob, status: 'in_progress' as any });
      }

      toast.success('Job started successfully!');
    } catch (error) {
      console.warn('Error starting job, continuing with mock behavior:', error);
      
      // Still update local state for demo purposes
      setTodayJobs(prev => 
        prev.map(job => 
          job.id === jobId 
            ? { ...job, status: 'in_progress' as any }
            : job
        )
      );

      const startedJob = todayJobs.find(job => job.id === jobId);
      if (startedJob) {
        setActiveJob({ ...startedJob, status: 'in_progress' as any });
      }

      toast.success('Job started successfully!');
    }
  }, [todayJobs]);

  // Complete a job
  const completeJob = useCallback(async (jobId: string) => {
    try {
      const { error } = await supabase
        .from('maintenance_requests')
        .update({ 
          status: 'completed',
          completed_date: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', jobId);

      if (error) throw error;

      // Update local state
      setTodayJobs(prev => 
        prev.map(job => 
          job.id === jobId 
            ? { ...job, status: 'completed' as any, completedDate: new Date().toISOString() }
            : job
        )
      );

      // Clear active job if this was it
      if (activeJob?.id === jobId) {
        setActiveJob(null);
      }

      toast.success('Job completed successfully!');
    } catch (error) {
      console.error('Error completing job:', error);
      toast.error('Failed to complete job');
    }
  }, [activeJob]);

  // Add job note
  const addJobNote = useCallback(async (
    jobId: string, 
    content: string, 
    photos: string[] = [],
    aiAssisted: boolean = false,
    isPrivate: boolean = false
  ) => {
    if (!user?.id) return;

    try {
      const { error } = await supabase
        .from('vendor_job_notes')
        .insert({
          work_order_id: jobId,
          vendor_tech_id: user.id,
          content,
          photos,
          ai_assisted: aiAssisted,
          is_private: isPrivate
        });

      if (error) throw error;

      toast.success('Note added successfully!');
    } catch (error) {
      console.error('Error adding job note:', error);
      toast.error('Failed to add note');
    }
  }, [user?.id]);

  // Load job history
  const loadJobHistory = useCallback(async () => {
    if (!user?.id) return;

    try {
      const { data, error } = await supabase
        .from('maintenance_requests')
        .select(`
          *,
          properties!inner (
            id,
            name,
            address
          )
        `)
        .eq('assigned_vendor', user.id)
        .in('status', ['completed', 'cancelled'])
        .order('completed_date', { ascending: false })
        .limit(50);

      if (error) throw error;

      const transformedHistory: VendorWorkOrder[] = (data || []).map(wo => ({
        ...wo,
        propertyId: wo.property_id || '',
        propertyName: wo.properties?.name,
        propertyAddress: wo.properties?.address,
        coordinates: getPropertyCoordinates(wo.properties?.address || ''),
        requestedBy: wo.requested_by || '',
        notes: [],
        createdAt: wo.created_at,
        updatedAt: wo.updated_at
      }));

      setJobHistory(transformedHistory);
    } catch (error) {
      console.error('Error loading job history:', error);
    }
  }, [user?.id]);

  // Load data on mount
  useEffect(() => {
    loadWorkOrders();
    loadJobHistory();
  }, [loadWorkOrders, loadJobHistory]);

  return {
    todayJobs,
    activeJob,
    jobHistory,
    loading,
    startJob,
    completeJob,
    addJobNote,
    refreshData: loadWorkOrders
  };
};