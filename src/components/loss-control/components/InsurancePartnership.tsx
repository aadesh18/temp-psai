
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Building, Users, Star } from 'lucide-react';

const InsurancePartnership = () => {
  return (
    <Card className="shadow-3d hover:shadow-3d-hover bg-gradient-to-r from-green-600/10 to-blue-600/10 border-green-500/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-white">
          <Building className="h-6 w-6 text-green-400" />
          Insurance Partnership Benefits
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-1">$24.5K</div>
            <div className="text-sm text-green-300">Annual Premium Savings</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-1">15%</div>
            <div className="text-sm text-blue-300">Average Discount Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-1">98%</div>
            <div className="text-sm text-purple-300">Claim Approval Rate</div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button className="bg-green-600 hover:bg-green-700 text-white shadow-3d hover:shadow-3d-hover">
            <Users className="h-4 w-4 mr-2" />
            Contact Insurance Partners
          </Button>
          <Button variant="outline" className="bg-gray-800 border-gray-600 hover:bg-gray-700 text-white">
            <Star className="h-4 w-4 mr-2" />
            View Success Stories
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default InsurancePartnership;
