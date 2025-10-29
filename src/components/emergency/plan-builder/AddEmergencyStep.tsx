
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus } from 'lucide-react';
import { EmergencyStep } from './types';

interface AddEmergencyStepProps {
  newStep: Partial<EmergencyStep>;
  onNewStepChange: (updates: Partial<EmergencyStep>) => void;
  onAddStep: () => void;
}

const AddEmergencyStep: React.FC<AddEmergencyStepProps> = ({
  newStep,
  onNewStepChange,
  onAddStep
}) => {
  return (
    <Card className="bg-black/95 backdrop-blur-sm border-0 shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Plus className="h-5 w-5 text-green-400" />
          Add Emergency Step
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input
          placeholder="Step title"
          value={newStep.title || ''}
          onChange={(e) => onNewStepChange({ title: e.target.value })}
          className="text-foreground placeholder:text-muted-foreground bg-card border-border"
        />
        
        <Textarea
          placeholder="Detailed description of the step..."
          value={newStep.description || ''}
          onChange={(e) => onNewStepChange({ description: e.target.value })}
          className="min-h-20 text-foreground placeholder:text-muted-foreground bg-card border-border"
        />
        
        <Input
          placeholder="Responsible person/team"
          value={newStep.responsibility || ''}
          onChange={(e) => onNewStepChange({ responsibility: e.target.value })}
          className="text-foreground placeholder:text-muted-foreground bg-card border-border"
        />
        
        <div className="grid grid-cols-2 gap-2">
          <Select 
            value={newStep.priority || 'medium'} 
            onValueChange={(value: any) => onNewStepChange({ priority: value })}
          >
            <SelectTrigger className="text-foreground bg-card border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-card text-foreground border-border">
              <SelectItem value="low" className="text-foreground hover:bg-muted">Low Priority</SelectItem>
              <SelectItem value="medium" className="text-foreground hover:bg-muted">Medium Priority</SelectItem>
              <SelectItem value="high" className="text-foreground hover:bg-muted">High Priority</SelectItem>
              <SelectItem value="critical" className="text-foreground hover:bg-muted">Critical</SelectItem>
            </SelectContent>
          </Select>
          
          <Input
            placeholder="Time (e.g., 5 min)"
            value={newStep.estimatedTime || ''}
            onChange={(e) => onNewStepChange({ estimatedTime: e.target.value })}
            className="text-foreground placeholder:text-muted-foreground bg-card border-border"
          />
        </div>
        
        <Button onClick={onAddStep} className="w-full bg-green-600 hover:bg-green-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Step
        </Button>
      </CardContent>
    </Card>
  );
};

export default AddEmergencyStep;
