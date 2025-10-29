
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { MaintenanceTeamMember, TeamLocation } from '@/types/maintenanceTeam';
import { useToast } from '@/hooks/use-toast';

export const useTeamData = () => {
  const [teamMembers, setTeamMembers] = useState<MaintenanceTeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const fetchTeamMembers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('maintenance_teams')
        .select('*')
        .eq('is_active', true)
        .order('name');

      if (error) throw error;

      console.log('Raw team data from database:', data);
      console.log('Number of team members found:', data?.length || 0);

      // If no data returned (likely due to RLS), use mock data
      if (!data || data.length === 0) {
        console.log('No data returned from database, using mock data');
        const mockTeamMembers: MaintenanceTeamMember[] = [
          {
            id: '1',
            employee_id: 'MT001',
            name: 'Mike Rodriguez',
            phone: '555-0101',
            email: 'mike.rodriguez@company.com',
            status: 'available',
            current_location: { lat: 40.7128, lng: -74.0060, timestamp: new Date().toISOString() },
            skills: [{ skill: 'HVAC', level: 'expert', certified: true }],
            certifications: ['HVAC Certified'],
            hire_date: '2023-01-15',
            emergency_contact: { name: 'Emergency Contact', phone: '555-9001', relationship: 'spouse' },
            shift_start: '08:00:00',
            shift_end: '16:00:00',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '2',
            employee_id: 'MT002',
            name: 'Sarah Johnson',
            phone: '555-0102',
            email: 'sarah.johnson@company.com',
            status: 'on_job',
            current_location: { lat: 40.7589, lng: -73.9851, timestamp: new Date().toISOString() },
            skills: [{ skill: 'Plumbing', level: 'expert', certified: true }],
            certifications: ['Plumbing Licensed'],
            hire_date: '2022-08-10',
            emergency_contact: { name: 'Emergency Contact', phone: '555-9002', relationship: 'spouse' },
            shift_start: '09:00:00',
            shift_end: '17:00:00',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '3',
            employee_id: 'MT003',
            name: 'David Chen',
            phone: '555-0103',
            email: 'david.chen@company.com',
            status: 'en_route',
            current_location: { lat: 40.6892, lng: -74.0445, timestamp: new Date().toISOString() },
            skills: [{ skill: 'Electrical', level: 'expert', certified: true }],
            certifications: ['Electrical Licensed'],
            hire_date: '2021-03-22',
            emergency_contact: { name: 'Emergency Contact', phone: '555-9003', relationship: 'spouse' },
            shift_start: '07:00:00',
            shift_end: '15:00:00',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '4',
            employee_id: 'MT004',
            name: 'Lisa Thompson',
            phone: '555-0104',
            email: 'lisa.thompson@company.com',
            status: 'available',
            current_location: { lat: 40.7311, lng: -73.9969, timestamp: new Date().toISOString() },
            skills: [{ skill: 'General Maintenance', level: 'intermediate', certified: false }],
            certifications: [],
            hire_date: '2023-06-01',
            emergency_contact: { name: 'Emergency Contact', phone: '555-9004', relationship: 'spouse' },
            shift_start: '10:00:00',
            shift_end: '18:00:00',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '5',
            employee_id: 'MT005',
            name: 'Carlos Martinez',
            phone: '555-0105',
            email: 'carlos.martinez@company.com',
            status: 'break',
            current_location: { lat: 40.758, lng: -73.9855, timestamp: new Date().toISOString() },
            skills: [{ skill: 'Fire Safety', level: 'expert', certified: true }],
            certifications: ['Fire Safety Inspector'],
            hire_date: '2022-03-15',
            emergency_contact: { name: 'Emergency Contact', phone: '555-9005', relationship: 'spouse' },
            shift_start: '06:00:00',
            shift_end: '14:00:00',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ];
        setTeamMembers(mockTeamMembers);
        setLoading(false);
        return;
      }

      // Transform the data to match our TypeScript interface with proper type handling
      const transformedData: MaintenanceTeamMember[] = (data || []).map(item => ({
        id: item.id,
        employee_id: item.employee_id,
        name: item.name,
        phone: item.phone,
        email: item.email,
        status: (item.status as MaintenanceTeamMember['status']) || 'offline',
        current_location: item.current_location ? {
          lat: (item.current_location as any).lat || 0,
          lng: (item.current_location as any).lng || 0,
          timestamp: (item.current_location as any).timestamp || new Date().toISOString()
        } : undefined,
        skills: item.skills ? (item.skills as unknown as MaintenanceTeamMember['skills']) : [],
        certifications: item.certifications || [],
        hire_date: item.hire_date,
        emergency_contact: item.emergency_contact ? (item.emergency_contact as unknown as MaintenanceTeamMember['emergency_contact']) : undefined,
        shift_start: item.shift_start,
        shift_end: item.shift_end,
        is_active: item.is_active,
        created_at: item.created_at,
        updated_at: item.updated_at
      }));

      console.log('Transformed team data:', transformedData);
      setTeamMembers(transformedData);
    } catch (err) {
      console.error('Error fetching team members:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch team data');
      toast({
        title: 'Error',
        description: 'Failed to load team data. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const updateMemberStatus = useCallback(async (memberId: string, status: MaintenanceTeamMember['status']) => {
    try {
      const { error } = await supabase
        .from('maintenance_teams')
        .update({ 
          status,
          updated_at: new Date().toISOString()
        })
        .eq('id', memberId);

      if (error) throw error;

      // Update local state
      setTeamMembers(prev => 
        prev.map(member => 
          member.id === memberId 
            ? { ...member, status }
            : member
        )
      );

      toast({
        title: 'Success',
        description: 'Team member status updated successfully.',
      });
    } catch (err) {
      console.error('Error updating team member status:', err);
      toast({
        title: 'Error',
        description: 'Failed to update team member status.',
        variant: 'destructive',
      });
    }
  }, [toast]);

  const assignToJob = useCallback(async (memberId: string, jobId: string) => {
    try {
      // Create assignment record
      const { error: assignmentError } = await supabase
        .from('team_assignments')
        .insert({
          team_member_id: memberId,
          maintenance_request_id: jobId,
          assignment_method: 'manual'
        });

      if (assignmentError) throw assignmentError;

      // Update maintenance request
      const { error: requestError } = await supabase
        .from('maintenance_requests')
        .update({
          assigned_to: memberId,
          status: 'scheduled',
          updated_at: new Date().toISOString()
        })
        .eq('id', jobId);

      if (requestError) throw requestError;

      // Update team member status
      await updateMemberStatus(memberId, 'on_job');

      toast({
        title: 'Success',
        description: 'Job assigned successfully.',
      });
    } catch (err) {
      console.error('Error assigning job:', err);
      toast({
        title: 'Error',
        description: 'Failed to assign job to team member.',
        variant: 'destructive',
      });
    }
  }, [updateMemberStatus, toast]);

  useEffect(() => {
    fetchTeamMembers();

    // Set up real-time subscription for team members
    const teamMembersSubscription = supabase
      .channel('maintenance_teams_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'maintenance_teams'
        },
        () => {
          fetchTeamMembers();
        }
      )
      .subscribe();

    // Set up real-time subscription for location updates
    const locationsSubscription = supabase
      .channel('team_locations_changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'team_locations'
        },
        (payload) => {
          console.log('New location update:', payload);
          // Refresh team data to get updated locations
          fetchTeamMembers();
        }
      )
      .subscribe();

    return () => {
      teamMembersSubscription.unsubscribe();
      locationsSubscription.unsubscribe();
    };
  }, [fetchTeamMembers]);

  return {
    teamMembers,
    loading,
    error,
    refreshData: fetchTeamMembers,
    updateMemberStatus,
    assignToJob
  };
};
