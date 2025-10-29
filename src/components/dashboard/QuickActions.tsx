
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Wrench, Users, Shield, FileText } from 'lucide-react';

const QuickActions: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-card text-card-foreground rounded-lg border p-6">
      <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-4">
        <div 
          className="bg-muted/50 rounded-lg p-4 cursor-pointer hover:bg-muted transition-colors text-center"
          onClick={() => navigate('/maintenance/new')}
        >
          <Wrench className="h-6 w-6 mx-auto mb-2" />
          <span className="text-sm font-medium">Schedule Maintenance</span>
        </div>
        <div 
          className="bg-muted/50 rounded-lg p-4 cursor-pointer hover:bg-muted transition-colors text-center"
          onClick={() => navigate('/vendors/performance')}
        >
          <Users className="h-6 w-6 mx-auto mb-2" />
          <span className="text-sm font-medium">Review Vendors</span>
        </div>
        <div 
          className="bg-muted/50 rounded-lg p-4 cursor-pointer hover:bg-muted transition-colors text-center"
          onClick={() => navigate('/losses/new')}
        >
          <Shield className="h-6 w-6 mx-auto mb-2" />
          <span className="text-sm font-medium">Report Loss</span>
        </div>
        <div 
          className="bg-muted/50 rounded-lg p-4 cursor-pointer hover:bg-muted transition-colors text-center"
          onClick={() => navigate('/insurance/claims')}
        >
          <FileText className="h-6 w-6 mx-auto mb-2" />
          <span className="text-sm font-medium">Insurance Claims</span>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;
