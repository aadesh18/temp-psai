export interface SecuritySession {
  id: string;
  technician_id: string;
  maintenance_request_id: string;
  session_token: string;
  verification_code: string;
  technician_photo_url: string | null;
  is_verified: boolean;
  verification_timestamp: string | null;
  expires_at: string;
  created_at: string;
  technician_name: string;
  technician_company: string;
  work_order_number: string;
  distance_miles: number | null;
  status: 'far' | 'approaching' | 'nearby' | 'verified';
}

export interface TenantSecurityBadgeProps {
  tenantProfileId: string;
}
