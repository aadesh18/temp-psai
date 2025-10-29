
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Target, Users, CheckCircle2, Zap } from 'lucide-react';

const PriorityActionsCard: React.FC = () => {
  return (
    <Card className="bg-gray-900/95 border-red-500/30">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Target className="h-5 w-5 text-red-500" />
          Priority Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
            <div className="flex items-start gap-3">
              <Users className="h-5 w-5 text-yellow-400 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-semibold text-yellow-300">Team Capacity</h4>
                <p className="text-sm text-yellow-200/80">
                  No team members available - consider vendor dispatch
                </p>
              </div>
            </div>
          </div>

          <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-400 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-semibold text-green-300">All Clear</h4>
                <p className="text-sm text-green-200/80">
                  No priority actions required at this time
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-gray-700">
          <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
            <Zap className="h-4 w-4 mr-2" />
            Emergency Dispatch
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default PriorityActionsCard;
