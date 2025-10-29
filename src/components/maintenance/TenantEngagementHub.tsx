import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  MessageSquare, 
  Calendar, 
  BarChart3,
  Settings,
  Mail,
  Bell,
  Smartphone
} from 'lucide-react';

// Import the components we created
import TenantRequestsManager from './TenantRequestsManager';
import TenantRequestsDashboard from '@/components/dashboard/TenantRequestsDashboard';

interface TenantEngagementHubProps {
  propertyId?: string;
}

const TenantEngagementHub: React.FC<TenantEngagementHubProps> = ({ propertyId }) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tenant Engagement Hub</h1>
          <p className="text-muted-foreground">
            Manage tenant relationships, requests, and communication
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="gap-2">
            <Smartphone className="h-4 w-4" />
            Mobile App Active
          </Badge>
          <Button className="gap-2">
            <Settings className="h-4 w-4" />
            App Settings
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dashboard" className="gap-2">
            <BarChart3 className="h-4 w-4" />
            Dashboard
          </TabsTrigger>
          <TabsTrigger value="requests" className="gap-2">
            <MessageSquare className="h-4 w-4" />
            Requests
          </TabsTrigger>
          <TabsTrigger value="communication" className="gap-2">
            <Mail className="h-4 w-4" />
            Communication
          </TabsTrigger>
          <TabsTrigger value="scheduling" className="gap-2">
            <Calendar className="h-4 w-4" />
            Scheduling
          </TabsTrigger>
          <TabsTrigger value="tenants" className="gap-2">
            <Users className="h-4 w-4" />
            Tenants
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <TenantRequestsDashboard />
        </TabsContent>

        <TabsContent value="requests" className="space-y-6">
          <TenantRequestsManager propertyId={propertyId} />
        </TabsContent>

        <TabsContent value="communication" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Communication Center
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <MessageSquare className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="font-semibold">Direct Messages</h3>
                        <p className="text-sm text-muted-foreground">
                          Real-time chat with tenants
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Bell className="h-8 w-8 text-secondary" />
                      <div>
                        <h3 className="font-semibold">Announcements</h3>
                        <p className="text-sm text-muted-foreground">
                          Broadcast important updates
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Smartphone className="h-8 w-8 text-accent" />
                      <div>
                        <h3 className="font-semibold">Push Notifications</h3>
                        <p className="text-sm text-muted-foreground">
                          Mobile app notifications
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scheduling" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Maintenance Scheduling
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-primary">12</div>
                      <div className="text-sm text-muted-foreground">Today's Jobs</div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-secondary">45</div>
                      <div className="text-sm text-muted-foreground">This Week</div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-accent">8</div>
                      <div className="text-sm text-muted-foreground">Emergency</div>
                    </CardContent>
                  </Card>
                </div>

                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-3">Upcoming Appointments</h3>
                  <div className="space-y-3">
                    {[
                      { time: '9:00 AM', unit: 'Unit 4B', type: 'HVAC Repair', priority: 'high' },
                      { time: '11:30 AM', unit: 'Unit 2A', type: 'Plumbing', priority: 'medium' },
                      { time: '2:00 PM', unit: 'Unit 7C', type: 'Electrical', priority: 'urgent' }
                    ].map((appointment, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="text-sm font-medium">{appointment.time}</div>
                          <div className="text-sm text-muted-foreground">{appointment.unit}</div>
                          <div className="text-sm">{appointment.type}</div>
                        </div>
                        <Badge 
                          variant={
                            appointment.priority === 'urgent' ? 'destructive' :
                            appointment.priority === 'high' ? 'secondary' :
                            'default'
                          }
                        >
                          {appointment.priority}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tenants" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Tenant Directory
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold">156</div>
                      <div className="text-sm text-muted-foreground">Total Tenants</div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-secondary">142</div>
                      <div className="text-sm text-muted-foreground">App Users</div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-primary">89%</div>
                      <div className="text-sm text-muted-foreground">Satisfaction</div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-accent">23</div>
                      <div className="text-sm text-muted-foreground">Active Requests</div>
                    </CardContent>
                  </Card>
                </div>

                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-3">Recent Activity</h3>
                  <div className="space-y-3">
                    {[
                      { tenant: 'Sarah Johnson', unit: '4B', action: 'Submitted maintenance request', time: '2 hours ago' },
                      { tenant: 'Mike Chen', unit: '2A', action: 'Rated completed work', time: '4 hours ago' },
                      { tenant: 'Emma Davis', unit: '7C', action: 'Updated contact info', time: '1 day ago' }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="text-sm font-medium">{activity.tenant}</div>
                          <div className="text-sm text-muted-foreground">Unit {activity.unit}</div>
                          <div className="text-sm">{activity.action}</div>
                        </div>
                        <div className="text-xs text-muted-foreground">{activity.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TenantEngagementHub;