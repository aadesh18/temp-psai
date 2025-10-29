import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Lightbulb } from 'lucide-react';
import { AutomatedAction } from '@/types/iot-integration';

interface AutomationRulesTabProps {
  automatedActions: AutomatedAction[];
}

const AutomationRulesTab: React.FC<AutomationRulesTabProps> = ({ automatedActions }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5" />
          Automated Response Rules
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {automatedActions.map((action) => (
          <div key={action.id} className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-semibold">{action.name}</h3>
                <Badge variant={action.enabled ? 'default' : 'secondary'}>
                  {action.enabled ? 'Active' : 'Disabled'}
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground mb-2">
                <strong>Trigger:</strong> {action.trigger}
              </div>
              <div className="text-sm text-muted-foreground mb-2">
                <strong>Action:</strong> {action.action}
              </div>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>Success Rate: {action.successRate}%</span>
                <span>Last Triggered: {action.lastTriggered || 'Never'}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Switch checked={action.enabled} />
              <Button size="sm" variant="outline">Configure</Button>
            </div>
          </div>
        ))}
        
        <Button className="w-full">Add New Automation Rule</Button>
      </CardContent>
    </Card>
  );
};

export default AutomationRulesTab;