
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Building, Star } from 'lucide-react';
import VendorMapboxMap from './VendorMapboxMap';
import EcosystemStats from './EcosystemStats';
import PredictiveVendorAnalytics from './PredictiveVendorAnalytics';
import AIVendorDispatch from './AIVendorDispatch';
import VendorDetailsPanel from './VendorDetailsPanel';
import ViewModeToggle from './ViewModeToggle';
import { useVendorData } from './hooks/useVendorData';
import { ViewMode, VendorLocation } from './types';

const VendorEcosystemMap: React.FC = () => {
  const [selectedVendor, setSelectedVendor] = useState<VendorLocation | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('map');
  const [showAIDispatch, setShowAIDispatch] = useState(false);

  const vendors = useVendorData();
  
  const activeVendors = vendors.filter((vendor: VendorLocation) => vendor.status === 'working').length;
  const avgResponseTime = '2.4 hours';
  const satisfactionScore = 4.7;

  return (
    <div className="space-y-6 pt-12 md:pt-16 lg:pt-20">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Vendor Ecosystem Network</h1>
          <p className="text-gray-300">AI-powered vendor management and dispatch system</p>
        </div>
        <ViewModeToggle
          currentMode={viewMode}
          onModeChange={setViewMode}
        />
      </div>

      {/* Ecosystem Stats */}
      <EcosystemStats vendors={vendors} />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Vendor Map/View */}
        <div className="xl:col-span-2">
          <Card className="bg-gray-900/95 border-red-500/30">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-white flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-red-500" />
                  Vendor Network {viewMode === 'map' ? 'Map' : 'Overview'}
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-500/20 text-green-300 border-green-500/50">
                    {activeVendors} Active
                  </Badge>
                  <Button
                    size="sm"
                    onClick={() => setShowAIDispatch(true)}
                    className="bg-purple-600 hover:bg-purple-700 text-white"
                  >
                    AI Dispatch
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {viewMode === 'map' ? (
                <div className="h-96 relative">
                  <VendorMapboxMap
                    vendors={vendors}
                    onVendorSelect={setSelectedVendor}
                    selectedVendor={selectedVendor}
                  />
                </div>
              ) : (
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {vendors.slice(0, 6).map((vendor: VendorLocation, index: number) => (
                      <div 
                        key={vendor.id || index}
                        className="p-4 bg-gray-800 rounded-lg hover:bg-gray-700 cursor-pointer transition-colors"
                        onClick={() => setSelectedVendor(vendor)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-white">{vendor.name}</h4>
                          <Badge className={vendor.status === 'working' ? 'bg-green-500' : 'bg-gray-500'}>
                            {vendor.status}
                          </Badge>
                        </div>
                        <p className="text-gray-400 text-sm mb-2">{vendor.specialty || vendor.category}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-yellow-400" />
                            <span className="text-white">{vendor.rating || (vendor.inSITE22Score / 20).toFixed(1)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Building className="h-3 w-3 text-blue-400" />
                            <span className="text-gray-300">{vendor.completedJobs || vendor.totalJobs || 0} jobs</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Vendor Details & Analytics */}
        <div className="space-y-6">
          {/* AI Vendor Dispatch */}
          <AIVendorDispatch />

          {/* Selected Vendor Details */}
          {selectedVendor && (
            <VendorDetailsPanel
              vendor={selectedVendor}
              onClose={() => setSelectedVendor(null)}
            />
          )}

          {/* Predictive Analytics */}
          <PredictiveVendorAnalytics />
        </div>
      </div>

      {/* AI Dispatch Modal */}
      {showAIDispatch && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-900 p-6 rounded-xl border border-red-500/30 max-w-2xl w-full mx-4">
            <h3 className="text-xl font-bold text-white mb-4">AI Vendor Dispatch</h3>
            <p className="text-gray-300 mb-4">
              AI is analyzing current work orders and vendor availability to optimize dispatch decisions.
            </p>
            <div className="flex justify-end">
              <Button onClick={() => setShowAIDispatch(false)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorEcosystemMap;
