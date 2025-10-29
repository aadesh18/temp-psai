
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Brain, Zap } from 'lucide-react';
import { getAutomatedActions } from './constants';

interface AutomationPreviewProps {
  isTriggered: boolean;
}

const AutomationPreview: React.FC<AutomationPreviewProps> = ({ isTriggered }) => {
  const automatedActions = getAutomatedActions(isTriggered);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <div className="p-2 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-400/30">
          <Brain className="h-6 w-6 text-purple-400" />
        </div>
        AI-Powered Automation Preview
      </h2>
      
      <p className="text-gray-300 mb-6 leading-relaxed">
        When triggered, ClaimTrigger™ will automatically execute these actions in sequence:
      </p>
      
      <div className="space-y-4">
        {automatedActions.map((action, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl border border-gray-700/50 hover:border-purple-500/30 transition-all duration-200">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-lg border border-purple-400/30">
                <action.icon className="h-4 w-4 text-purple-400" />
              </div>
              <div>
                <span className="text-sm font-medium text-white">{action.action}</span>
                <div className="text-xs text-gray-400 mt-1">Estimated time: {action.time}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="text-xs border-green-500/30 text-green-400 bg-green-500/10">
                <Zap className="h-3 w-3 mr-1" />
                Ready
              </Badge>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-950/50 to-purple-950/50 rounded-xl border border-blue-500/30">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-400/30 mt-1">
            <Brain className="h-4 w-4 text-blue-400" />
          </div>
          <div>
            <h4 className="font-semibold text-blue-300 mb-1">Carrier Integration</h4>
            <p className="text-blue-200 text-sm leading-relaxed">
              Pre-configured templates for State Farm, Travelers, Chubb, and 15+ other major carriers ensure instant compatibility and processing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutomationPreview;
