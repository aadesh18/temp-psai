
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calculator, TrendingUp, MapPin, Brain } from 'lucide-react';

const RepairEstimator = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2 text-white">
            <Calculator className="h-6 w-6 text-indigo-600" />
            AI-Powered Repair & Replacement Estimator
          </h1>
          <p className="text-white">Xactimate-like regional cost data with AI optimization</p>
        </div>
      </div>

      <Card className="shadow-3d hover:shadow-3d-hover">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Brain className="h-5 w-5 text-indigo-400" />
            Smart Estimation Engine
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
              <MapPin className="h-8 w-8 mx-auto mb-3 text-indigo-400" />
              <h4 className="font-semibold text-white mb-2">Regional Cost Data</h4>
              <p className="text-sm text-gray-300">Real-time pricing from your zip code</p>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
              <TrendingUp className="h-8 w-8 mx-auto mb-3 text-green-400" />
              <h4 className="font-semibold text-white mb-2">Historical Analysis</h4>
              <p className="text-sm text-gray-300">Similar claims in your area</p>
            </div>
            <div className="text-center p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
              <Brain className="h-8 w-8 mx-auto mb-3 text-purple-400" />
              <h4 className="font-semibold text-white mb-2">AI Optimization</h4>
              <p className="text-sm text-gray-300">Detects under-claiming risks</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RepairEstimator;
