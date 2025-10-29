
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap, FileText, Clock } from 'lucide-react';

const InsuranceQuickActions: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Card className="shadow-3d hover:shadow-3d-hover">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Zap className="h-5 w-5 text-red-400" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button 
            onClick={() => navigate('/insurance-optimization/claim-trigger')}
            className="bg-red-600 hover:bg-red-700 text-white h-14 shadow-3d-red hover:shadow-3d-red-hover"
          >
            <Zap className="h-5 w-5 mr-2" />
            Trigger Emergency Claim
          </Button>
          <Button 
            onClick={() => navigate('/insurance-optimization/document-locker')}
            variant="outline"
            className="h-14 bg-gray-800 border-gray-600 hover:bg-gray-700 text-white"
          >
            <FileText className="h-5 w-5 mr-2" />
            Upload Documents
          </Button>
          <Button 
            onClick={() => navigate('/insurance-optimization/compliance')}
            variant="outline"
            className="h-14 bg-gray-800 border-gray-600 hover:bg-gray-700 text-white"
          >
            <Clock className="h-5 w-5 mr-2" />
            Check Deadlines
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default InsuranceQuickActions;
