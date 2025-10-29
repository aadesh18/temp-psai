
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  MapPin,
  Route,
  BarChart3
} from 'lucide-react';

const ManagerView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Field Operations Command Center</h2>
        <p className="text-white">Real-time oversight of all field operations</p>
      </div>

      {/* Live Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">8</div>
            <div className="text-sm text-muted-foreground">Active Technicians</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">23</div>
            <div className="text-sm text-muted-foreground">Jobs Completed Today</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">12</div>
            <div className="text-sm text-muted-foreground">En Route</div>
          </CardContent>
        </Card>
      </div>

      {/* Live Technician Tracking */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Live Technician Locations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: 'Mike Johnson', status: 'en_route', job: '#1523', eta: '12 min', location: 'Oak St' },
              { name: 'Sarah Wilson', status: 'working', job: '#1521', eta: 'On site', location: 'Pine Ave' },
              { name: 'Tom Davis', status: 'completed', job: '#1520', eta: 'Done', location: 'Elm Dr' }
            ].map((tech, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    tech.status === 'working' ? 'bg-green-500' :
                    tech.status === 'en_route' ? 'bg-blue-500' : 'bg-gray-500'
                  }`}></div>
                  <div>
                    <div className="font-medium">{tech.name}</div>
                    <div className="text-sm text-muted-foreground">{tech.location} • Job {tech.job}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">{tech.eta}</div>
                  <Button size="sm" variant="outline">
                    <Route className="h-3 w-3 mr-1" />
                    Track
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Analytics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Performance Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-lg font-bold">94%</div>
              <div className="text-xs text-muted-foreground">On-Time Arrival</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">4.8★</div>
              <div className="text-xs text-muted-foreground">Avg Rating</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">18min</div>
              <div className="text-xs text-muted-foreground">Avg Response</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold">87%</div>
              <div className="text-xs text-muted-foreground">First-Time Fix</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ManagerView;
