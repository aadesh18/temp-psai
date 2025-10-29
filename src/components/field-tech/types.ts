
export interface MockTechnician {
  id: string;
  name: string;
  status: 'en_route' | 'working' | 'completed';
  currentJob: string;
  eta: string;
  completedToday: number;
  rating: number;
}

export interface MockJob {
  id: string;
  address: string;
  priority: 'high' | 'medium' | 'low';
  eta: string;
  status: 'en_route' | 'scheduled' | 'working' | 'completed';
  coordinates: { lat: number; lng: number };
}

export interface Location {
  lat: number;
  lng: number;
}
