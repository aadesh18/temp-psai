
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Zap, CheckCircle, Clock, Loader2 } from 'lucide-react';
import { getAutomatedActions } from './constants';

interface ProcessingStatusProps {
  isTriggered: boolean;
}

const ProcessingStatus: React.FC<ProcessingStatusProps> = ({ isTriggered }) => {
  const automatedActions = getAutomatedActions(isTriggered);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <div className="p-2 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl border border-orange-400/30">
          <Zap className="h-6 w-6 text-orange-400" />
        </div>
        ClaimTrigger™ Processing
      </h2>
      
      <div className="space-y-4">
        {automatedActions.map((action, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-gray-800/30 rounded-xl border border-gray-700/50">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-10 h-10 bg-gray-700/50 rounded-xl border border-gray-600/50">
                <action.icon className="h-5 w-5 text-gray-300" />
              </div>
              <div>
                <span className="text-sm font-medium text-white">{action.action}</span>
                <div className="text-xs text-gray-400 mt-1">Expected completion: {action.time}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {action.status === 'completed' && (
                <>
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                    Complete
                  </Badge>
                </>
              )}
              {action.status === 'in-progress' && (
                <>
                  <Loader2 className="h-5 w-5 text-blue-400 animate-spin" />
                  <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                    Processing
                  </Badge>
                </>
              )}
              {action.status === 'pending' && (
                <>
                  <Clock className="h-5 w-5 text-gray-400" />
                  <Badge variant="outline" className="border-gray-500/30 text-gray-400">
                    Pending
                  </Badge>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-gradient-to-r from-orange-950/50 to-red-950/50 rounded-xl border border-orange-500/30">
        <div className="flex items-center gap-3">
          <Loader2 className="h-5 w-5 text-orange-400 animate-spin" />
          <div>
            <h4 className="font-semibold text-orange-300">AI Processing Active</h4>
            <p className="text-orange-200 text-sm">Advanced algorithms are analyzing your incident and generating optimal claim documentation...</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessingStatus;
