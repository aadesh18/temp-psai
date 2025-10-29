
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, Activity } from 'lucide-react';
import { dashboardVendors } from '@/data/dashboard-vendors';
import AICommandCenter from './ai-dispatch/AICommandCenter';
import VendorRecommendationCard from './ai-dispatch/VendorRecommendationCard';
import AIInsightsPanel from './ai-dispatch/AIInsightsPanel';
import { VendorDispatchRecommendation } from './ai-dispatch/types';

const AIVendorDispatch: React.FC = () => {
  const navigate = useNavigate();
  const [isDispatchActive, setIsDispatchActive] = useState(false);
  const [aiRecommendations, setAiRecommendations] = useState<VendorDispatchRecommendation[]>([]);
  const [selectedVendor, setSelectedVendor] = useState<string | null>(null);

  useEffect(() => {
    // Use actual vendor data from dashboard-vendors
    const timer = setTimeout(() => {
      const recommendations = dashboardVendors.slice(0, 3).map((vendor, index) => ({
        vendorId: vendor.id,
        vendorName: vendor.company,
        inSITE22Score: vendor.performance.overallScore,
        estimatedArrival: `${12 + (index * 6)} mins`,
        costEstimate: 285 + (index * 25),
        successProbability: Math.max(85, vendor.performance.overallScore - 5),
        reasons: [
          vendor.performance.overallScore >= 90 ? 'Highest inSITE22™ score' : 'Strong inSITE22™ performance',
          index === 0 ? 'Nearest location' : 'Available nearby',
          vendor.isPriority ? 'Priority vendor' : 'Reliable service'
        ],
        location: { lat: 40.7128 + (index * 0.05), lng: -74.0060 + (index * 0.05) },
        totalJobs: vendor.performance.totalJobs
      }));
      
      // Sort by inSITE22™ score descending
      recommendations.sort((a, b) => b.inSITE22Score - a.inSITE22Score);
      
      setAiRecommendations(recommendations);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleDispatch = (vendorId: string) => {
    setSelectedVendor(vendorId);
    setIsDispatchActive(true);
    // Simulate dispatch process
    setTimeout(() => {
      setIsDispatchActive(false);
    }, 3000);
  };

  const handleViewDetails = (vendorId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/vendors/${vendorId}`);
  };

  return (
    <div className="space-y-6">
      {/* AI Command Center Header */}
      <AICommandCenter />

      {/* AI Vendor Recommendations */}
      <Card className="bg-gray-900/95 border-red-500/30">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5 text-blue-400" />
            AI Vendor Recommendations
          </CardTitle>
          <p className="text-gray-300">Optimized vendor selection based on inSITE22™ performance analytics</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {aiRecommendations.length === 0 ? (
            <div className="text-center py-8">
              <Activity className="h-12 w-12 mx-auto mb-4 text-blue-400 animate-pulse" />
              <p className="text-gray-400">VendorMind AI is analyzing optimal vendors...</p>
              <div className="mt-4 flex justify-center">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {aiRecommendations.map((vendor, index) => (
                <VendorRecommendationCard
                  key={vendor.vendorId}
                  vendor={vendor}
                  index={index}
                  isDispatchActive={isDispatchActive}
                  selectedVendor={selectedVendor}
                  onDispatch={handleDispatch}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* AI Insights Panel */}
      <AIInsightsPanel recommendations={aiRecommendations} />
    </div>
  );
};

export default AIVendorDispatch;
