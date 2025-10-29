
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, MapPin, Zap, Eye, Lock } from 'lucide-react';

const SecurityFeaturesOverview = () => {
  const features = [
    {
      icon: Shield,
      title: 'Multi-Layer Security',
      description: 'Biometric verification, QR codes, and encrypted handshake protocols'
    },
    {
      icon: MapPin,
      title: 'Geofenced Proximity',
      description: 'Automatic detection when technician and tenant are within range'
    },
    {
      icon: Zap,
      title: 'Real-Time Alerts',
      description: 'Instant notifications when your technician arrives nearby'
    },
    {
      icon: Eye,
      title: 'Visual Verification',
      description: 'Photo ID comparison and live video verification options'
    }
  ];

  return (
    <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lock className="h-5 w-5" />
          Advanced Security Features
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <Icon className="h-8 w-8 mx-auto mb-2 opacity-90" />
                <h3 className="font-semibold mb-1">{feature.title}</h3>
                <p className="text-sm opacity-80">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default SecurityFeaturesOverview;
