
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, AlertTriangle, CheckCircle } from 'lucide-react';

const InsuranceDifferentiation: React.FC = () => {
  return (
    <Card className="shadow-3d hover:shadow-3d-hover">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Brain className="h-6 w-6 text-red-400" />
          Revolutionary Differentiation vs Traditional PropTech
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-400 text-lg">Common PropTech Limitations</h4>
            <div className="space-y-3">
              {[
                'Basic work order systems',
                'Manual insurance documentation',
                'Reactive emergency response',
                'Generic maintenance logs',
                'Limited claim support'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-semibold text-red-400 text-lg">PropertyShield AI Advantages</h4>
            <div className="space-y-3">
              {[
                'End-to-end risk and recovery coordination',
                'Pre-configured smart claim workflows',
                'Proactive AI-powered risk scoring',
                'Legally defensible timestamped proof chains',
                'Adjuster collaboration & AI optimization'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-red-600/10 rounded-lg border border-red-500/20">
                  <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                  <span className="text-red-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InsuranceDifferentiation;
