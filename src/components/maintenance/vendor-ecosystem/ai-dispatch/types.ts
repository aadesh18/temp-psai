
export interface VendorDispatchRecommendation {
  vendorId: string;
  vendorName: string;
  inSITE22Score: number;
  estimatedArrival: string;
  costEstimate: number;
  successProbability: number;
  reasons: string[];
  location: { lat: number; lng: number };
  totalJobs: number;
}
