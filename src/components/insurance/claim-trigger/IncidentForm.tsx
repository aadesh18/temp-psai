
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { incidentTypes, severityLevels } from './constants';

interface IncidentFormProps {
  incidentType: string;
  severity: string;
  description: string;
  onIncidentTypeChange: (type: string) => void;
  onSeverityChange: (severity: string) => void;
  onDescriptionChange: (description: string) => void;
}

const IncidentForm: React.FC<IncidentFormProps> = ({
  incidentType,
  severity,
  description,
  onIncidentTypeChange,
  onSeverityChange,
  onDescriptionChange
}) => {
  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <div className="p-2 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl border border-blue-400/30">
          <span className="text-2xl">📋</span>
        </div>
        Incident Details
      </h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-3 text-gray-200">
            Incident Type <span className="text-red-400">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {incidentTypes.map((type) => (
              <Button
                key={type.value}
                variant={incidentType === type.value ? "default" : "outline"}
                className={`justify-start text-left h-auto py-3 px-4 rounded-xl transition-all duration-200 ${
                  incidentType === type.value 
                    ? "bg-gradient-to-r from-red-600 to-red-700 text-white border-red-400/50 shadow-lg" 
                    : "border-gray-600 text-gray-300 hover:border-red-400/50 hover:bg-red-500/10"
                }`}
                onClick={() => onIncidentTypeChange(type.value)}
              >
                <span className="mr-3 text-lg">{type.icon}</span>
                <span className="font-medium">{type.label}</span>
              </Button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-3 text-gray-200">
            Severity Level <span className="text-red-400">*</span>
          </label>
          <div className="grid grid-cols-2 gap-3">
            {severityLevels.map((level) => (
              <Button
                key={level.value}
                variant={severity === level.value ? "default" : "outline"}
                className={`justify-center h-auto py-3 px-4 rounded-xl transition-all duration-200 ${
                  severity === level.value 
                    ? "bg-gradient-to-r from-orange-600 to-red-600 text-white border-orange-400/50 shadow-lg" 
                    : "border-gray-600 text-gray-300 hover:border-orange-400/50 hover:bg-orange-500/10"
                }`}
                onClick={() => onSeverityChange(level.value)}
              >
                <span className="font-medium">{level.label}</span>
              </Button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-3 text-gray-200">
            Description <span className="text-red-400">*</span>
          </label>
          <Textarea
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            placeholder="Describe what happened, location, extent of damage, any injuries..."
            rows={4}
            className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 rounded-xl focus:border-red-400/50 focus:ring-red-400/20 resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-3 text-gray-200">
            Contact Information
          </label>
          <Input
            placeholder="Your phone number for adjuster contact"
            type="tel"
            className="bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 rounded-xl focus:border-blue-400/50 focus:ring-blue-400/20"
          />
        </div>
      </div>
    </div>
  );
};

export default IncidentForm;
