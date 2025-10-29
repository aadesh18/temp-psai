
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, TrendingUp, Wrench, Brain } from 'lucide-react';

const PredictiveQuickActions = () => {
  return (
    <Card className="bg-gray-900/95 border-red-500/20 backdrop-blur-sm shadow-3d hover:shadow-3d-hover transition-all duration-300">
      <CardHeader>
        <CardTitle className="text-white">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Button className="h-20 flex-col gap-2 bg-red-600 hover:bg-red-700">
            <Calendar className="h-5 w-5" />
            Schedule All High Priority
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2 border-red-500/30 text-white hover:bg-red-500/10">
            <TrendingUp className="h-5 w-5" />
            Generate Report
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2 border-red-500/30 text-white hover:bg-red-500/10">
            <Wrench className="h-5 w-5" />
            Bulk Create Work Orders
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2 border-red-500/30 text-white hover:bg-red-500/10">
            <Brain className="h-5 w-5" />
            Retrain Models
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default PredictiveQuickActions;
