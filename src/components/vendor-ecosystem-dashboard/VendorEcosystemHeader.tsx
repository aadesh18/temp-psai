import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, Activity, TrendingUp, Zap, X } from 'lucide-react';

interface VendorEcosystemHeaderProps {
  onDismiss: () => void;
}

const VendorEcosystemHeader: React.FC<VendorEcosystemHeaderProps> = ({ onDismiss }) => {
  return (
    <Card className="bg-gradient-to-r from-red-600 via-black to-red-900 border-red-500/30 relative animate-fade-in">
      <Button
        onClick={onDismiss}
        variant="ghost"
        size="sm"
        className="absolute top-4 right-4 text-white/60 hover:text-white hover:bg-white/10 z-10"
      >
        <X className="h-4 w-4" />
      </Button>
      <CardHeader>
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-2">
            AI Vendor Ecosystem
          </h1>
          <p className="text-red-200 text-lg">
            The world's most advanced vendor management and dispatch system
          </p>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-black/30 rounded-lg backdrop-blur-sm">
            <Brain className="h-8 w-8 text-blue-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">AI-Powered</div>
            <div className="text-sm text-red-200">Smart Dispatch</div>
          </div>
          <div className="text-center p-4 bg-black/30 rounded-lg backdrop-blur-sm">
            <Activity className="h-8 w-8 text-green-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">Real-Time</div>
            <div className="text-sm text-red-200">Tracking</div>
          </div>
          <div className="text-center p-4 bg-black/30 rounded-lg backdrop-blur-sm">
            <TrendingUp className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">Predictive</div>
            <div className="text-sm text-red-200">Analytics</div>
          </div>
          <div className="text-center p-4 bg-black/30 rounded-lg backdrop-blur-sm">
            <Zap className="h-8 w-8 text-purple-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-white">Automated</div>
            <div className="text-sm text-red-200">Optimization</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default VendorEcosystemHeader;