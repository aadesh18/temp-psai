import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  Building2,
  Target,
  Activity,
  Bell,
  Settings,
  Filter,
  Search
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useDispatchData } from '@/hooks/useDispatchData';

import JobIntakePanel from './JobIntakePanel';
import SmartAssignmentPanel from './SmartAssignmentPanel';
import LiveStatusBoard from './LiveStatusBoard';
import ContextSwitcher from './ContextSwitcher';

interface DispatchDashboardProps {
  userProfile: {
    role: string;
    vendorshield_company_id: string;
  };
}

const DispatchDashboard: React.FC<DispatchDashboardProps> = ({ userProfile }) => {
  const [clientContext, setClientContext] = useState<'propertyshield' | 'company'>('propertyshield');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const { 
    jobs, 
    technicians, 
    metrics, 
    loading, 
    assignJob, 
    updateJobStatus,
    refreshData 
  } = useDispatchData(userProfile.vendorshield_company_id, clientContext);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || job.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleJobAssignment = async (jobId: string, technicianId: string, method: string) => {
    try {
      await assignJob(jobId, technicianId, method);
      refreshData();
    } catch (error) {
      console.error('Failed to assign job:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Context Switcher & Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Dispatch Dashboard</h2>
          <ContextSwitcher 
            currentContext={clientContext} 
            onContextChange={setClientContext}
            propertyShieldCount={metrics.propertyshield_jobs}
            companyJobsCount={metrics.company_jobs}
          />
        </div>
        
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="border-white/20 text-white">
            {userProfile.role.replace('vendorshield_', '').replace('_', ' ').toUpperCase()}
          </Badge>
          <Button
            variant="outline"
            size="sm"
            onClick={refreshData}
            className="border-white/20 text-white hover:bg-white/10"
          >
            <Activity className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Live Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Active Jobs</p>
                <p className="text-2xl font-bold text-white">{metrics.active_jobs}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Available Techs</p>
                <p className="text-2xl font-bold text-white">{metrics.available_technicians}</p>
              </div>
              <Users className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Avg Response</p>
                <p className="text-2xl font-bold text-white">{metrics.avg_response_time}min</p>
              </div>
              <Clock className="h-8 w-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Completion Rate</p>
                <p className="text-2xl font-bold text-white">{metrics.completion_rate}%</p>
              </div>
              <Target className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60" />
              <Input
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder-white/60"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48 bg-white/10 border-white/20 text-white">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent className="bg-black/90 border-white/20">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-full md:w-48 bg-white/10 border-white/20 text-white">
                <SelectValue placeholder="Filter by priority" />
              </SelectTrigger>
              <SelectContent className="bg-black/90 border-white/20">
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Main Dispatch Interface */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Job Intake Panel */}
        <div className="xl:col-span-1">
          <JobIntakePanel
            jobs={filteredJobs}
            clientContext={clientContext}
            loading={loading}
            onJobSelect={(job) => console.log('Selected job:', job)}
          />
        </div>

        {/* Smart Assignment Panel */}
        <div className="xl:col-span-1">
          <SmartAssignmentPanel
            technicians={technicians}
            onAssignJob={handleJobAssignment}
            loading={loading}
          />
        </div>

        {/* Live Status Board */}
        <div className="xl:col-span-1">
          <LiveStatusBoard
            technicians={technicians}
            jobs={filteredJobs}
            onStatusUpdate={updateJobStatus}
            loading={loading}
          />
        </div>
      </div>

      {/* Role-specific Actions */}
      {userProfile.role === 'vendorshield_company_admin' && (
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Admin Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                <Users className="h-4 w-4 mr-2" />
                Manage Team
              </Button>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                <Building2 className="h-4 w-4 mr-2" />
                Company Settings
              </Button>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                <Bell className="h-4 w-4 mr-2" />
                Notification Rules
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default DispatchDashboard;