
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain } from 'lucide-react';

const EmergencyEmptyState: React.FC = () => {
  return (
    <Card className="bg-gradient-to-r from-green-50 to-blue-50">
      <CardContent className="p-8 text-center">
        <Brain className="h-16 w-16 mx-auto mb-4 text-blue-600" />
        <h3 className="text-xl font-semibold mb-2">AI Emergency Orchestrator Ready</h3>
        <p className="text-muted-foreground mb-4">
          Advanced emergency response system active. All automated protocols ready for instant deployment.
        </p>
        <Badge className="bg-green-100 text-green-800">
          All Systems Operational - Zero Manual Intervention Required
        </Badge>
      </CardContent>
    </Card>
  );
};

export default EmergencyEmptyState;
