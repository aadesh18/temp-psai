
import { dashboardVendors } from '@/data/dashboard-vendors';
import { VendorLocation } from '../types';

export const useVendorData = (): VendorLocation[] => {
  // Convert dashboard vendors to vendor locations with realistic NYC-area coordinates
  const vendors: VendorLocation[] = dashboardVendors.slice(0, 6).map((vendor, index) => ({
    id: vendor.id,
    name: vendor.company,
    category: vendor.category.replace('_', ' ').toUpperCase(),
    specialty: vendor.category.replace('_', ' ').toUpperCase(),
    status: index === 0 ? 'working' : index === 1 ? 'available' : index === 2 ? 'en_route' : index === 3 ? 'available' : index === 4 ? 'offline' : 'available',
    location: { 
      // Generate realistic NYC area coordinates
      lat: 40.7128 + (Math.random() - 0.5) * 0.2, 
      lng: -74.0060 + (Math.random() - 0.5) * 0.2 
    },
    currentJobs: index === 0 ? 2 : index === 2 ? 1 : 0,
    eta: index === 0 ? '15 mins to completion' : index === 2 ? '8 mins to site' : undefined,
    distance: `${(0.3 + (index * 0.2)).toFixed(1)} miles`,
    inSITE22Score: vendor.performance.overallScore,
    totalJobs: vendor.performance.totalJobs,
    completedJobs: vendor.performance.totalJobs,
    rating: vendor.performance.overallScore / 20 // Convert to 5-star scale
  }));

  return vendors;
};
