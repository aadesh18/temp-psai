import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockVendors, mockRecommendations, mockJobRequest } from '@/data/vendor-dispatch-data';
import JobRequestCard from '@/components/vendor-dispatch/JobRequestCard';
import VendorRecommendationCard from '@/components/vendor-dispatch/VendorRecommendationCard';
import VendorNetworkCard from '@/components/vendor-dispatch/VendorNetworkCard';
import OptimizationPanel from '@/components/vendor-dispatch/OptimizationPanel';

const AIVendorDispatchIntelligence: React.FC = () => {
  const vendors = mockVendors;
  const smartRecommendations = mockRecommendations;
  const jobRequest = mockJobRequest;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">AI Vendor Dispatch Intelligence</h1>
          <p className="text-muted-foreground">Smart vendor matching with predictive optimization</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Emergency Protocol</Button>
          <Button>Smart Dispatch</Button>
        </div>
      </div>

      {/* Current Job Context */}
      <JobRequestCard jobRequest={jobRequest} />

      <Tabs defaultValue="recommendations" className="space-y-4">
        <TabsList>
          <TabsTrigger value="recommendations">Smart Recommendations</TabsTrigger>
          <TabsTrigger value="vendors">Vendor Network</TabsTrigger>
          <TabsTrigger value="optimization">AI Optimization</TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations" className="space-y-4">
          <div className="grid gap-4">
            {smartRecommendations.map((rec) => {
              const vendor = vendors.find(v => v.id === rec.vendorId)!;
              return (
                <VendorRecommendationCard
                  key={rec.vendorId}
                  vendor={vendor}
                  recommendation={rec}
                />
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="vendors" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {vendors.map((vendor) => (
              <VendorNetworkCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="optimization" className="space-y-4">
          <OptimizationPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AIVendorDispatchIntelligence;