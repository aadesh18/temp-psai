
export interface MaintenanceTeamMember {
  id: string;
  name: string;
  employee_id: string;
  phone: string;
  email: string;
  status: 'available' | 'on_job' | 'en_route' | 'break' | 'offline';
  current_location?: {
    lat: number;
    lng: number;
    timestamp: string;
  };
  skills?: Array<{
    skill: string;
    level: 'novice' | 'intermediate' | 'expert' | 'master';
    certified: boolean;
  }>;
  certifications?: string[];
  hire_date?: string;
  emergency_contact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  shift_start?: string;
  shift_end?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface TeamLocation {
  id: string;
  team_member_id: string;
  latitude: number;
  longitude: number;
  accuracy?: number;
  speed?: number;
  heading?: number;
  job_id?: string;
  location_type: 'tracking' | 'job_site' | 'office' | 'break';
  created_at: string;
}

export interface TeamPerformanceMetrics {
  id: string;
  team_member_id: string;
  period_start: string;
  period_end: string;
  insite22_score: number;
  jobs_completed: number;
  avg_response_time?: string;
  avg_completion_time?: string;
  first_time_fix_rate: number;
  customer_satisfaction_avg: number;
  efficiency_score: number;
  safety_incidents: number;
  training_hours: number;
  overtime_hours: number;
  created_at: string;
  updated_at: string;
}
