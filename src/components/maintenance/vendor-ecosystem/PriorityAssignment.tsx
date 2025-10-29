import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  X,
  Zap,
  AlertTriangle,
  Clock,
  MapPin,
  ChevronUp,
  ChevronDown,
  Users
} from 'lucide-react';

interface PriorityAssignmentProps {
  onClose: () => void;
}

const PriorityAssignment: React.FC<PriorityAssignmentProps> = ({ onClose }) => {
  const [selectedRequests, setSelectedRequests] = useState<string[]>([]);

  const maintenanceRequests = [
    {
      id: '1',
      title: 'HVAC System Failure - Unit 304',
      priority: 'high',
      location: 'Building A, Unit 304',
      assignedTo: 'Mike Rodriguez',
      estimatedTime: '2 hours',
      description: 'Complete HVAC system failure, tenant without heating'
    },
    {
      id: '2',
      title: 'Plumbing Leak - Kitchen',
      priority: 'critical',
      location: 'Building B, Unit 102',
      assignedTo: 'Sarah Johnson',
      estimatedTime: '1 hour',
      description: 'Major kitchen leak causing water damage'
    },
    {
      id: '3',
      title: 'Electrical Outlet Not Working',
      priority: 'medium',
      location: 'Building C, Unit 205',
      assignedTo: 'Unassigned',
      estimatedTime: '30 minutes',
      description: 'Multiple outlets not functioning in living room'
    },
    {
      id: '4',
      title: 'Broken Window',
      priority: 'low',
      location: 'Building A, Unit 150',
      assignedTo: 'David Chen',
      estimatedTime: '45 minutes',
      description: 'Cracked window needs replacement'
    }
  ];

  const priorityColors = {
    critical: 'bg-red-500',
    high: 'bg-orange-500',
    medium: 'bg-yellow-500',
    low: 'bg-green-500'
  };

  const priorityOrder = ['critical', 'high', 'medium', 'low'];

  const toggleRequestSelection = (requestId: string) => {
    setSelectedRequests(prev => 
      prev.includes(requestId) 
        ? prev.filter(id => id !== requestId)
        : [...prev, requestId]
    );
  };

  const changePriority = (requestId: string, direction: 'up' | 'down') => {
    // Priority adjustment logic would go here
    console.log(`Changing priority for ${requestId} ${direction}`);
  };

  const bulkAssignPriority = (priority: string) => {
    console.log(`Bulk assigning priority ${priority} to requests:`, selectedRequests);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-6xl bg-orange-900/95 border-orange-500/50 shadow-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="bg-orange-500/20 border-b border-orange-500/30">
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="h-6 w-6 text-orange-400 animate-pulse" />
              Priority Assignment Center
            </CardTitle>
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="text-orange-300 hover:text-white hover:bg-orange-500/20"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="p-6 space-y-6">
          {/* Bulk Actions */}
          {selectedRequests.length > 0 && (
            <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Users className="h-5 w-5" />
                Bulk Priority Assignment ({selectedRequests.length} selected)
              </h3>
              <div className="flex gap-2">
                {priorityOrder.map((priority) => (
                  <Button
                    key={priority}
                    onClick={() => bulkAssignPriority(priority)}
                    className={`${priorityColors[priority as keyof typeof priorityColors]} hover:opacity-80 text-white capitalize`}
                    size="sm"
                  >
                    Set to {priority}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Maintenance Requests List */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Current Maintenance Requests</h3>
            <div className="space-y-3">
              {maintenanceRequests.map((request) => (
                <div
                  key={request.id}
                  className={`bg-gray-800/50 rounded-lg p-4 border ${
                    selectedRequests.includes(request.id) 
                      ? 'border-orange-500 bg-orange-500/10' 
                      : 'border-gray-700'
                  } cursor-pointer transition-all`}
                  onClick={() => toggleRequestSelection(request.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-medium text-white">{request.title}</h4>
                        <Badge 
                          className={`${priorityColors[request.priority as keyof typeof priorityColors]} text-white capitalize`}
                        >
                          {request.priority}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-400 mb-3">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {request.location}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          {request.estimatedTime}
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          {request.assignedTo}
                        </div>
                      </div>
                      
                      <p className="text-gray-300 text-sm">{request.description}</p>
                    </div>
                    
                    {/* Priority Controls */}
                    <div className="flex flex-col gap-1 ml-4">
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          changePriority(request.id, 'up');
                        }}
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-green-400 hover:text-green-300 hover:bg-green-500/20"
                      >
                        <ChevronUp className="h-4 w-4" />
                      </Button>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          changePriority(request.id, 'down');
                        }}
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-red-400 hover:text-red-300 hover:bg-red-500/20"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-4 pt-4 border-t border-gray-700">
            <Button
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white flex-1"
            >
              <AlertTriangle className="h-4 w-4 mr-2" />
              Escalate Critical
            </Button>
            <Button
              size="lg"
              className="bg-orange-600 hover:bg-orange-700 text-white flex-1"
            >
              <Zap className="h-4 w-4 mr-2" />
              Auto-Assign Teams
            </Button>
            <Button
              size="lg"
              className="bg-yellow-600 hover:bg-yellow-700 text-white flex-1"
            >
              <Clock className="h-4 w-4 mr-2" />
              Schedule Batch
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PriorityAssignment;