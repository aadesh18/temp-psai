
export interface VendorLocation {
  id: string;
  name: string;
  specialty?: string;
  category?: string;
  status: 'available' | 'working' | 'en_route' | 'offline';
  location: {
    lat: number;
    lng: number;
  };
  rating?: number;
  completedJobs?: number;
  currentJobs?: number;
  totalJobs?: number;
  inSITE22Score: number;
  responseTime?: string;
  distance?: string;
  eta?: string;
  phone?: string;
  email?: string;
  certifications?: string[];
}

export type ViewMode = 'map' | 'list' | 'grid';

export interface VendorData {
  vendors: VendorLocation[];
  workOrders: any[];
  isLoading: boolean;
}
