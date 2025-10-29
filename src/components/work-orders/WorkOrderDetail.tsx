import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  Phone,
  Mail,
  FileText,
  Camera,
  Play,
  Pause,
  CheckCircle,
  Calendar,
  Plus
} from 'lucide-react';
import { fetchWorkOrders } from '@/services/workOrderService';
import { MaintenanceRequest } from '@/types';

const WorkOrderDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [workOrders, setWorkOrders] = useState<MaintenanceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const loadWorkOrders = async () => {
      try {
        const orders = await fetchWorkOrders();
        setWorkOrders(orders);
      } catch (error) {
        console.error('Error fetching work orders:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadWorkOrders();
  }, []);
  
  // Find the work order by ID
  const workOrder = workOrders.find(order => order.id === id);
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-red-900 p-4 sm:p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              onClick={() => navigate('/work-orders')}
              className="flex items-center gap-2 bg-gray-700/50 border-gray-600 text-foreground hover:bg-gray-600"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to Work Orders</span>
              <span className="sm:hidden">Back</span>
            </Button>
          </div>
          <Card className="bg-card/50 border-gray-700/50 backdrop-blur-xl">
            <CardContent className="p-6 text-center">
              <p className="text-gray-300">Loading work order...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }
  
  if (!workOrder) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-red-900 p-4 sm:p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              onClick={() => navigate('/work-orders')}
              className="flex items-center gap-2 bg-gray-700/50 border-gray-600 text-foreground hover:bg-gray-600"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to Work Orders</span>
              <span className="sm:hidden">Back</span>
            </Button>
          </div>
          <Card className="bg-card/50 border-gray-700/50 backdrop-blur-xl">
            <CardContent className="p-6 text-center">
              <p className="text-gray-300">Work order not found</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500 text-foreground';
      case 'high': return 'bg-orange-500 text-foreground';
      case 'medium': return 'bg-yellow-500 text-black';
      case 'low': return 'bg-green-500 text-foreground';
      default: return 'bg-gray-500 text-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-600 text-foreground';
      case 'in_progress': return 'bg-blue-600 text-foreground';
      case 'scheduled': return 'bg-yellow-600 text-foreground';
      case 'pending': return 'bg-gray-600 text-foreground';
      case 'overdue': return 'bg-red-600 text-foreground';
      default: return 'bg-gray-600 text-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-red-900 p-4 sm:p-6">
      <div className="space-y-4 sm:space-y-6">
        {/* Mobile-optimized Header */}
        <div className="space-y-4">
          {/* Back Button Row */}
          <div className="flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={() => navigate('/work-orders')}
              className="flex items-center gap-2 bg-gray-700/50 border-gray-600 text-foreground hover:bg-gray-600"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back to Work Orders</span>
              <span className="sm:hidden">Back</span>
            </Button>
            
            {/* Mobile Action Buttons */}
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="bg-gray-700/50 border-gray-600 text-foreground hover:bg-gray-600">
                <FileText className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Print</span>
              </Button>
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-foreground">
                <span className="hidden sm:inline">Update Status</span>
                <span className="sm:hidden">Update</span>
              </Button>
            </div>
          </div>
          
          {/* Title Row */}
          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Work Order #{workOrder.id}</h1>
            <p className="text-foreground/80 text-sm sm:text-base">{workOrder.title}</p>
            <div className="flex flex-wrap gap-2">
              <Badge className={getPriorityColor(workOrder.priority)}>
                {workOrder.priority} Priority
              </Badge>
              <Badge className={getStatusColor(workOrder.status)}>
                {workOrder.status.replace('_', ' ')}
              </Badge>
            </div>
          </div>
        </div>

        {/* Mobile-first Layout */}
        <div className="space-y-6">
          {/* Quick Actions Card - Mobile First */}
          <Card className="bg-card/50 border-gray-700/50 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-foreground text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start bg-green-600 hover:bg-green-700 text-foreground">
                <Play className="h-4 w-4 mr-2" />
                Start Work
              </Button>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <Button variant="outline" className="justify-start bg-gray-700/50 border-gray-600 text-foreground hover:bg-gray-600">
                  <Pause className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Put on Hold</span>
                  <span className="sm:hidden">Hold</span>
                </Button>
                <Button variant="outline" className="justify-start bg-gray-700/50 border-gray-600 text-foreground hover:bg-gray-600">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Mark Complete</span>
                  <span className="sm:hidden">Complete</span>
                </Button>
                <Button variant="outline" className="justify-start bg-gray-700/50 border-gray-600 text-foreground hover:bg-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Work Order Details */}
          <Card className="bg-card/50 border-gray-700/50 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-foreground text-lg">Work Order Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2 text-foreground">Description</h4>
                <p className="text-gray-300 text-sm sm:text-base">{workOrder.description}</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-1 text-foreground">Property</h4>
                  <p className="text-sm text-gray-300">Property ID: {workOrder.propertyId}</p>
                </div>
                {workOrder.unitNumber && (
                  <div>
                    <h4 className="font-medium mb-1 text-foreground">Unit</h4>
                    <p className="text-sm text-gray-300">Unit {workOrder.unitNumber}</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-1 text-foreground">Created</h4>
                  <p className="text-sm text-gray-300">{new Date(workOrder.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-1 text-foreground">Category</h4>
                  <p className="text-sm text-gray-300">{workOrder.category}</p>
                </div>
              </div>

              {workOrder.estimatedCost && (
                <div>
                  <h4 className="font-medium mb-1 text-foreground">Estimated Cost</h4>
                  <p className="text-xl font-semibold text-green-400">${workOrder.estimatedCost}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Cost Breakdown */}
          <Card className="bg-card/50 border-gray-700/50 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-foreground text-lg">Cost Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-300">Labor</span>
                <span className="text-sm font-medium text-foreground">$150.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-300">Materials</span>
                <span className="text-sm font-medium text-foreground">$75.00</span>
              </div>
              <div className="flex justify-between border-t border-gray-600 pt-2">
                <span className="font-medium text-foreground">Total Estimated</span>
                <span className="font-medium text-green-400">${workOrder.estimatedCost || '225.00'}</span>
              </div>
            </CardContent>
          </Card>

          {/* Vendor Information */}
          {workOrder.assignedVendor && (
            <Card className="bg-card/50 border-gray-700/50 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-foreground text-lg">Assigned Vendor</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <h4 className="font-medium text-foreground">ABC Maintenance Co.</h4>
                  <p className="text-sm text-gray-300">Licensed Contractor</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" className="justify-start bg-gray-700/50 border-gray-600 text-foreground hover:bg-gray-600">
                    <Phone className="h-4 w-4 mr-2" />
                    Call Vendor
                  </Button>
                  <Button variant="outline" size="sm" className="justify-start bg-gray-700/50 border-gray-600 text-foreground hover:bg-gray-600">
                    <Mail className="h-4 w-4 mr-2" />
                    Email Vendor
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Activity Timeline */}
          <Card className="bg-card/50 border-gray-700/50 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-foreground text-lg">Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm sm:text-base">Work order created</p>
                    <p className="text-xs sm:text-sm text-gray-300">{new Date(workOrder.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                
                {workOrder.assignedVendor && (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground text-sm sm:text-base">Vendor assigned</p>
                      <p className="text-xs sm:text-sm text-gray-300">Assigned to maintenance vendor</p>
                    </div>
                  </div>
                )}
                
                {workOrder.status === 'completed' && (
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground text-sm sm:text-base">Work completed</p>
                      <p className="text-xs sm:text-sm text-gray-300">Work order marked as complete</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Photos */}
          <Card className="bg-card/50 border-gray-700/50 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground text-lg">
                <Camera className="h-5 w-5" />
                Photos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="aspect-square bg-gray-700/50 rounded-lg flex items-center justify-center">
                  <Camera className="h-8 w-8 text-muted-foreground" />
                </div>
                <div className="aspect-square bg-gray-700/50 rounded-lg flex items-center justify-center">
                  <Camera className="h-8 w-8 text-muted-foreground" />
                </div>
                <Button variant="outline" className="aspect-square bg-gray-700/50 border-gray-600 text-foreground hover:bg-gray-600">
                  <Plus className="h-6 w-6" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default WorkOrderDetail;