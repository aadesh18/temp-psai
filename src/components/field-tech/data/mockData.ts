
import { MockTechnician, MockJob } from '../types';

export const mockTechnician: MockTechnician = {
  id: 'tech-001',
  name: 'Mike Johnson',
  status: 'en_route',
  currentJob: '#1523',
  eta: '12 min',
  completedToday: 4,
  rating: 4.9
};

export const mockJobs: MockJob[] = [
  { 
    id: '#1523', 
    address: '123 Oak St, Unit 4B', 
    priority: 'high', 
    eta: '12 min', 
    status: 'en_route', 
    coordinates: { lat: 40.7128, lng: -74.0060 } 
  },
  { 
    id: '#1524', 
    address: '456 Pine Ave, Unit 2A', 
    priority: 'medium', 
    eta: '45 min', 
    status: 'scheduled', 
    coordinates: { lat: 40.7589, lng: -73.9851 } 
  },
  { 
    id: '#1525', 
    address: '789 Elm Dr, Apt 3C', 
    priority: 'low', 
    eta: '1.5 hr', 
    status: 'scheduled', 
    coordinates: { lat: 40.6892, lng: -74.0445 } 
  }
];
