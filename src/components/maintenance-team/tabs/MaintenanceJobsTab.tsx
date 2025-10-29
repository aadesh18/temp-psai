import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  ClipboardList, 
  Plus,
  MapPin,
  Clock,
  User as UserIcon
} from 'lucide-react';

interface MaintenanceJobsTabProps {
  user: User | null;
}

const MaintenanceJobsTab: React.FC<MaintenanceJobsTabProps> = ({ user }) => {
  const navigate = useNavigate();
  
  // Mock data - will be replaced with real data hooks
  const jobs = [
    {
      id: '1',
      workOrderNumber: 'WO-2024-0156',
      property: 'Sunset Apartments',
      propertyAddress: '123 Main St',
      unit: '4B',
      title: 'HVAC Unit Not Cooling',
      type: 'HVAC Repair',
      priority: 'urgent' as const,
      status: 'in_progress' as const,
      assignedTo: 'John Smith',
      scheduledDate: '2024-01-15T10:00:00Z',
      description: 'Tenant reports AC unit not cooling properly. Need to inspect and repair.'
    },
    {
      id: '2',
      workOrderNumber: 'WO-2024-0157',
      property: 'Downtown Plaza',
      propertyAddress: '456 Business Ave',
      unit: 'Lobby',
      title: 'Lobby Light Fixture Replacement',
      type: 'Electrical',
      priority: 'medium' as const,
      status: 'scheduled' as const,
      assignedTo: 'Jane Doe',
      scheduledDate: '2024-01-15T14:00:00Z',
      description: 'Replace burned out lobby light fixture with LED equivalent.'
    },
    {
      id: '3',
      workOrderNumber: 'WO-2024-0158',
      property: 'Garden View Complex',
      propertyAddress: '789 Garden Rd',
      unit: '2A',
      title: 'Kitchen Sink Leak',
      type: 'Plumbing',
      priority: 'high' as const,
      status: 'pending' as const,
      assignedTo: user?.name || 'Unassigned',
      scheduledDate: '2024-01-16T09:00:00Z',
      description: 'Tenant reports water leak under kitchen sink.'
    }
  ];

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <Badge className="bg-red-600 text-white">Urgent</Badge>;
      case 'high':
        return <Badge className="bg-orange-600 text-white">High</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-600 text-white">Medium</Badge>;
      default:
        return <Badge className="bg-blue-600 text-white">Normal</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in_progress':
        return <Badge className="bg-blue-600 text-white">In Progress</Badge>;
      case 'scheduled':
        return <Badge className="bg-green-600 text-white">Scheduled</Badge>;
      case 'pending':
        return <Badge className="bg-gray-600 text-white">Pending</Badge>;
      default:
        return <Badge className="bg-gray-600 text-white">{status}</Badge>;
    }
  };

  const isHighLevel = user?.role && ['maintenance_supervisor', 'maintenance_coordinator', 'maintenance_director'].includes(user.role);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white">Maintenance Jobs</h2>
          <p className="text-white/80 text-sm">
            {isHighLevel ? 'All team assignments' : 'Your assigned work orders'}
          </p>
        </div>
        <Button 
          className="bg-white/20 hover:bg-white/30 text-white border-white/30"
          size="sm"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Request
        </Button>
      </div>

      {/* Job Filter Tabs */}
      <div className="flex space-x-2 overflow-x-auto">
        {['All', 'Assigned', 'In Progress', 'Scheduled', 'Urgent'].map((filter) => (
          <button
            key={filter}
            className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-white text-sm whitespace-nowrap transition-colors"
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Jobs List */}
      <div className="space-y-3">
        {jobs.map((job) => (
          <Card key={job.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-semibold text-white">{job.title}</h3>
                  </div>
                  <p className="text-sm text-white/70 mb-1">{job.workOrderNumber}</p>
                  <div className="flex items-center space-x-4 text-sm text-white/80 mb-2">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {job.property} • {job.unit}
                    </div>
                  </div>
                  <p className="text-sm text-white/70">{job.description}</p>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  {getPriorityBadge(job.priority)}
                  {getStatusBadge(job.status)}
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-white/80 pt-3 border-t border-white/10">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <UserIcon className="h-4 w-4 mr-1" />
                    {job.assignedTo}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {new Date(job.scheduledDate).toLocaleDateString()}
                  </div>
                </div>
                <Button 
                  size="sm" 
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => navigate(`/work-orders/${job.id}`)}
                >
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions for Higher Roles */}
      {isHighLevel && (
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <ClipboardList className="h-5 w-5 mr-2" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              Assign Jobs
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white">
              Approve Requests
            </Button>
            <Button className="bg-orange-600 hover:bg-orange-700 text-white">
              Schedule Team
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              View Reports
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MaintenanceJobsTab;