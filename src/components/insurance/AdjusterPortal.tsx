
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Shield, FileText, MessageSquare, Clock, CheckCircle } from 'lucide-react';

const AdjusterPortal = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2 text-white">
            <Users className="h-6 w-6 text-purple-600" />
            Adjuster Collaboration Portal
          </h1>
          <p className="text-white">Reduce friction with adjusters through seamless collaboration</p>
        </div>
        <Badge className="bg-purple-100 text-purple-800">Beta Program</Badge>
      </div>

      <Card className="shadow-3d hover:shadow-3d-hover">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Shield className="h-6 w-6 text-purple-400" />
            Revolutionary Adjuster Experience
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 text-white">Portal Features</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">Secure document sharing portal</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">Real-time event logs and photos</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">Vendor quotes comparison</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">Timeline visibility</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-800/50 rounded-lg border border-gray-700/50">
                  <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <span className="text-gray-300">Compliance verification</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-white">Carrier Integrations</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <Badge className="bg-purple-600/20 text-purple-300 border-purple-500/30 hover:bg-purple-600/30">State Farm</Badge>
                <Badge className="bg-blue-600/20 text-blue-300 border-blue-500/30 hover:bg-blue-600/30">Travelers</Badge>
                <Badge className="bg-green-600/20 text-green-300 border-green-500/30 hover:bg-green-600/30">Chubb</Badge>
                <Badge className="bg-orange-600/20 text-orange-300 border-orange-500/30 hover:bg-orange-600/30">Liberty Mutual</Badge>
                <Badge className="bg-red-600/20 text-red-300 border-red-500/30 hover:bg-red-600/30">Hartford</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdjusterPortal;
