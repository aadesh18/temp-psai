import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { supabase } from '@/integrations/supabase/client';
import { 
  User, 
  MessageSquare, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Search,
  Filter,
  ArrowRight
} from 'lucide-react';
import { toast } from 'sonner';

interface TenantRequest {
  id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
  type: string;
  created_at: string;
  unit_number: string;
  tenant_profile_id: string;
  property_id: string;
  tenant_profile?: {
    user_id: string;
    preferences: any;
  };
  property?: {
    name: string;
    address: string;
  };
}

interface TenantRequestsManagerProps {
  propertyId?: string;
}

const TenantRequestsManager: React.FC<TenantRequestsManagerProps> = ({ propertyId }) => {
  const [requests, setRequests] = useState<TenantRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  useEffect(() => {
    loadTenantRequests();
    
    // Set up real-time subscription
    const channel = supabase
      .channel('tenant_requests_manager')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'maintenance_requests',
          filter: propertyId ? `property_id=eq.${propertyId}` : undefined
        },
        () => {
          loadTenantRequests();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [propertyId]);

  const loadTenantRequests = async () => {
    try {
      let query = supabase
        .from('maintenance_requests')
        .select(`
          *,
          tenant_profile:tenant_profiles(user_id, preferences),
          property:properties(name, address)
        `)
        .not('tenant_profile_id', 'is', null)
        .order('created_at', { ascending: false });

      if (propertyId) {
        query = query.eq('property_id', propertyId);
      }

      const { data, error } = await query;

      if (error) throw error;
      setRequests(data as any || []);
    } catch (error) {
      console.error('Error loading tenant requests:', error);
      toast.error('Failed to load tenant requests');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (requestId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('maintenance_requests')
        .update({ 
          status: newStatus as any,
          updated_at: new Date().toISOString()
        })
        .eq('id', requestId);

      if (error) throw error;

      // Send notification to tenant
      await sendTenantNotification(requestId, newStatus);
      
      toast.success('Request status updated');
      loadTenantRequests();
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update status');
    }
  };

  const sendTenantNotification = async (requestId: string, newStatus: string) => {
    try {
      const request = requests.find(r => r.id === requestId);
      if (!request) return;

      const { error } = await supabase
        .from('tenant_communications')
        .insert({
          tenant_profile_id: request.tenant_profile_id,
          sender_type: 'property_manager',
          sender_id: (await supabase.auth.getUser()).data.user?.id,
          content: `Your maintenance request "${request.title}" status has been updated to: ${newStatus.replace('_', ' ')}`,
          message_type: 'text',
          maintenance_request_id: requestId
        });

      if (error) throw error;
    } catch (error) {
      console.error('Error sending notification:', error);
    }
  };

  const convertToWorkOrder = async (requestId: string) => {
    try {
      const { error } = await supabase
        .from('maintenance_requests')
        .update({ 
          status: 'scheduled' as any,
          category: 'general_maintenance' as any,
          updated_at: new Date().toISOString()
        })
        .eq('id', requestId);

      if (error) throw error;

      toast.success('Request converted to work order');
      loadTenantRequests();
    } catch (error) {
      console.error('Error converting to work order:', error);
      toast.error('Failed to convert to work order');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in_progress': return 'bg-blue-100 text-blue-800';
      case 'scheduled': return 'bg-purple-100 text-purple-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-blue-100 text-blue-800';
      case 'low': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'in_progress': return Clock;
      case 'scheduled': return User;
      case 'pending': return AlertCircle;
      default: return Clock;
    }
  };

  const filteredRequests = requests.filter(request => {
    const matchesSearch = request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.unit_number.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || request.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  if (loading) {
    return (
      <div className="p-6 space-y-4">
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-gray-200 rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Tenant Requests</h2>
          <p className="text-muted-foreground">
            Manage maintenance requests from tenants
          </p>
        </div>
        <Badge variant="outline" className="text-lg px-3 py-1">
          {filteredRequests.length} requests
        </Badge>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search requests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="scheduled">Scheduled</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background"
              >
                <option value="all">All Priority</option>
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Requests List */}
      <div className="space-y-4">
        {filteredRequests.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                {searchTerm || statusFilter !== 'all' || priorityFilter !== 'all' 
                  ? 'No requests match your filters' 
                  : 'No tenant requests yet'
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredRequests.map((request) => {
            const StatusIcon = getStatusIcon(request.status);
            return (
              <Card key={request.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg">{request.title}</h3>
                        <Badge className={getPriorityColor(request.priority)}>
                          {request.priority}
                        </Badge>
                        <Badge className={getStatusColor(request.status)}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {request.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      
                      <p className="text-muted-foreground mb-3">
                        {request.description}
                      </p>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          Unit {request.unit_number}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {new Date(request.created_at).toLocaleDateString()}
                        </div>
                        {request.property && (
                          <div className="flex items-center gap-1">
                            <span>{request.property.name}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {request.status === 'pending' && (
                      <>
                        <Button 
                          onClick={() => handleStatusUpdate(request.id, 'scheduled')}
                          size="sm"
                          variant="outline"
                        >
                          Schedule
                        </Button>
                        <Button 
                          onClick={() => convertToWorkOrder(request.id)}
                          size="sm"
                          className="gap-2"
                        >
                          Convert to Work Order
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                    
                    {request.status === 'scheduled' && (
                      <Button 
                        onClick={() => handleStatusUpdate(request.id, 'in_progress')}
                        size="sm"
                        variant="outline"
                      >
                        Start Work
                      </Button>
                    )}
                    
                    {request.status === 'in_progress' && (
                      <Button 
                        onClick={() => handleStatusUpdate(request.id, 'completed')}
                        size="sm"
                        variant="outline"
                      >
                        Mark Complete
                      </Button>
                    )}
                    
                    <Button variant="ghost" size="sm" className="gap-2">
                      <MessageSquare className="h-4 w-4" />
                      Message Tenant
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};

export default TenantRequestsManager;