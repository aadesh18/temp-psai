import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface DispatchMetrics {
  active_jobs: number;
  available_technicians: number;
  avg_response_time: number;
  completion_rate: number;
  propertyshield_jobs: number;
  company_jobs: number;
}

interface Job {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: string;
  client_type: 'propertyshield' | 'direct_client';
  property_address?: string;
  client_name?: string;
  requested_by?: string;
  created_at: string;
  scheduled_date?: string;
  estimated_duration?: number;
}

interface Technician {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar_url?: string;
  current_location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  availability_status: 'available' | 'busy' | 'offline';
  skills: string[];
  current_job_id?: string;
  rating: number;
  jobs_completed: number;
  distance_from_job?: number;
  estimated_arrival?: number;
  skill_match_score?: number;
  current_job?: {
    id: string;
    title: string;
    address: string;
    started_at: string;
    estimated_completion: string;
    progress_percentage: number;
  };
}

export const useDispatchData = (companyId: string, clientContext: 'propertyshield' | 'company') => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [metrics, setMetrics] = useState<DispatchMetrics>({
    active_jobs: 0,
    available_technicians: 0,
    avg_response_time: 0,
    completion_rate: 0,
    propertyshield_jobs: 0,
    company_jobs: 0
  });
  const [loading, setLoading] = useState(true);

  const fetchJobs = useCallback(async () => {
    try {
      // For demo purposes, we'll create mock data
      // In production, this would query the maintenance_requests table
      const mockJobs: Job[] = [
        {
          id: '1',
          title: 'HVAC System Repair',
          description: 'Air conditioning unit not cooling properly in unit 4B',
          priority: 'high',
          status: 'pending',
          client_type: 'propertyshield',
          property_address: '123 Oak Manor Apartments, Unit 4B',
          client_name: 'Oak Manor Property Management',
          requested_by: 'Sarah Johnson',
          created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
          scheduled_date: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), // 4 hours from now
          estimated_duration: 3
        },
        {
          id: '2',
          title: 'Plumbing Leak Repair',
          description: 'Kitchen sink leaking underneath, causing water damage',
          priority: 'urgent',
          status: 'pending',
          client_type: 'propertyshield',
          property_address: '456 Sunset Ridge Condos, Unit 12A',
          client_name: 'Sunset Ridge Management',
          requested_by: 'Mike Chen',
          created_at: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 minutes ago
          estimated_duration: 2
        },
        {
          id: '3',
          title: 'Electrical Outlet Installation',
          description: 'Install additional electrical outlets in home office',
          priority: 'medium',
          status: 'pending',
          client_type: 'direct_client',
          property_address: '789 Maple Street, Springfield',
          client_name: 'Private Residence - Johnson Family',
          requested_by: 'Direct Client',
          created_at: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
          scheduled_date: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // tomorrow
          estimated_duration: 4
        },
        {
          id: '4',
          title: 'Window Replacement',
          description: 'Replace broken living room window',
          priority: 'high',
          status: 'assigned',
          client_type: 'direct_client',
          property_address: '321 Pine Avenue, Springfield',
          client_name: 'Miller Residence',
          requested_by: 'Direct Client',
          created_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
          estimated_duration: 5
        }
      ];

      setJobs(mockJobs);
      
      // Calculate metrics
      const propertyShieldJobs = mockJobs.filter(job => job.client_type === 'propertyshield').length;
      const companyJobs = mockJobs.filter(job => job.client_type === 'direct_client').length;
      const activeJobs = mockJobs.filter(job => ['pending', 'assigned', 'in_progress'].includes(job.status)).length;

      setMetrics(prev => ({
        ...prev,
        propertyshield_jobs: propertyShieldJobs,
        company_jobs: companyJobs,
        active_jobs: activeJobs
      }));

    } catch (error) {
      console.error('Error fetching jobs:', error);
      toast.error('Failed to load jobs');
    }
  }, []);

  const fetchTechnicians = useCallback(async () => {
    try {
      // For demo purposes, we'll create mock technician data
      // In production, this would query the profiles table with vendor roles
      const mockTechnicians: Technician[] = [
        {
          id: 'tech-1',
          name: 'John Smith',
          email: 'john.smith@company.com',
          phone: '(555) 123-4567',
          availability_status: 'available',
          skills: ['HVAC', 'Plumbing', 'Electrical'],
          rating: 4.8,
          jobs_completed: 156,
          distance_from_job: 2.3,
          estimated_arrival: 15,
          skill_match_score: 95
        },
        {
          id: 'tech-2',
          name: 'Maria Garcia',
          email: 'maria.garcia@company.com',
          phone: '(555) 234-5678',
          availability_status: 'busy',
          skills: ['Plumbing', 'General Maintenance'],
          rating: 4.9,
          jobs_completed: 203,
          current_job: {
            id: 'job-active-1',
            title: 'Bathroom Renovation',
            address: '567 Oak Street, Unit 3C',
            started_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
            estimated_completion: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now
            progress_percentage: 65
          }
        },
        {
          id: 'tech-3',
          name: 'David Wilson',
          email: 'david.wilson@company.com',
          phone: '(555) 345-6789',
          availability_status: 'available',
          skills: ['Electrical', 'HVAC', 'Appliance Repair'],
          rating: 4.6,
          jobs_completed: 89,
          distance_from_job: 5.1,
          estimated_arrival: 25,
          skill_match_score: 88
        },
        {
          id: 'tech-4',
          name: 'Lisa Chen',
          email: 'lisa.chen@company.com',
          phone: '(555) 456-7890',
          availability_status: 'busy',
          skills: ['General Maintenance', 'Painting', 'Carpentry'],
          rating: 4.7,
          jobs_completed: 134,
          current_job: {
            id: 'job-active-2',
            title: 'Kitchen Cabinet Repair',
            address: '890 Elm Street, Unit 7A',
            started_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
            estimated_completion: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(), // 3 hours from now
            progress_percentage: 30
          }
        },
        {
          id: 'tech-5',
          name: 'Robert Taylor',
          email: 'robert.taylor@company.com',
          availability_status: 'offline',
          skills: ['HVAC', 'Refrigeration'],
          rating: 4.5,
          jobs_completed: 67
        }
      ];

      setTechnicians(mockTechnicians);
      
      // Update metrics
      const availableTechnicians = mockTechnicians.filter(tech => tech.availability_status === 'available').length;
      
      setMetrics(prev => ({
        ...prev,
        available_technicians: availableTechnicians,
        avg_response_time: 18, // Mock average response time
        completion_rate: 94 // Mock completion rate
      }));

    } catch (error) {
      console.error('Error fetching technicians:', error);
      toast.error('Failed to load technicians');
    }
  }, []);

  const assignJob = useCallback(async (jobId: string, technicianId: string, method: string) => {
    try {
      // In production, this would create a dispatch_assignment record
      // For demo, we'll just update the local state
      setJobs(prev => prev.map(job => 
        job.id === jobId 
          ? { ...job, status: 'assigned' }
          : job
      ));

      setTechnicians(prev => prev.map(tech =>
        tech.id === technicianId
          ? { ...tech, availability_status: 'busy' as const }
          : tech
      ));

      toast.success(`Job assigned to technician via ${method === 'ai_recommendation' ? 'AI recommendation' : 'manual selection'}`);
    } catch (error) {
      console.error('Error assigning job:', error);
      toast.error('Failed to assign job');
      throw error;
    }
  }, []);

  const updateJobStatus = useCallback(async (jobId: string, status: string) => {
    try {
      // In production, this would update the maintenance_requests table
      setJobs(prev => prev.map(job => 
        job.id === jobId 
          ? { ...job, status }
          : job
      ));

      if (status === 'completed') {
        // Free up the technician
        const job = jobs.find(j => j.id === jobId);
        if (job) {
          setTechnicians(prev => prev.map(tech =>
            tech.current_job?.id === jobId
              ? { ...tech, availability_status: 'available' as const, current_job: undefined }
              : tech
          ));
        }
      }

      toast.success(`Job status updated to ${status}`);
    } catch (error) {
      console.error('Error updating job status:', error);
      toast.error('Failed to update job status');
    }
  }, [jobs]);

  const refreshData = useCallback(async () => {
    setLoading(true);
    await Promise.all([fetchJobs(), fetchTechnicians()]);
    setLoading(false);
  }, [fetchJobs, fetchTechnicians]);

  useEffect(() => {
    refreshData();
  }, [refreshData, clientContext]);

  return {
    jobs,
    technicians,
    metrics,
    loading,
    assignJob,
    updateJobStatus,
    refreshData
  };
};