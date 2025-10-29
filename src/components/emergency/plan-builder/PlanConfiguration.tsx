
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileText } from 'lucide-react';
import { EmergencyPlan, EmergencyType } from './types';

interface PlanConfigurationProps {
  plan: EmergencyPlan;
  emergencyTypes: readonly EmergencyType[];
  onPlanChange: (updates: Partial<{ name: string; type: string }>) => void;
}

const PlanConfiguration: React.FC<PlanConfigurationProps> = ({
  plan,
  emergencyTypes,
  onPlanChange
}) => {
  return (
    <Card className="bg-black/95 backdrop-blur-sm border-0 shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <FileText className="h-5 w-5 text-blue-400" />
          Plan Configuration
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-300">Plan Name</label>
          <Input
            placeholder="e.g., Fire Emergency Protocol"
            value={plan.name}
            onChange={(e) => onPlanChange({ name: e.target.value })}
            className="text-foreground placeholder:text-muted-foreground bg-card border-border"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-300">Emergency Type</label>
          <Select value={plan.type} onValueChange={(value) => onPlanChange({ type: value })}>
            <SelectTrigger className="text-foreground bg-card border-border">
              <SelectValue placeholder="Select emergency type" className="text-muted-foreground" />
            </SelectTrigger>
            <SelectContent className="bg-card text-foreground border-border">
              {emergencyTypes.map(type => (
                <SelectItem key={type} value={type} className="text-foreground hover:bg-muted">
                  {type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="font-medium text-foreground mb-2">Plan Statistics</h3>
          <div className="text-sm text-gray-300 space-y-1">
            <div>Total Steps: {plan.steps.length}</div>
            <div>Critical Steps: {plan.steps.filter(s => s.priority === 'critical').length}</div>
            <div>Completion Status: {plan.steps.length > 0 ? 'In Progress' : 'Not Started'}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PlanConfiguration;
