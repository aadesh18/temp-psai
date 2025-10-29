import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Navigation, 
  MapPin, 
  Route, 
  Clock, 
  Fuel, 
  Zap,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';

const GPSNavigationInterface: React.FC = () => {
  const [isNavigating, setIsNavigating] = useState(false);
  const [routeOptimization, setRouteOptimization] = useState('optimal');

  const todayRoutes = [
    {
      id: '1',
      destination: '142 Oak Street, Building A',
      eta: '10:45 AM',
      distance: '2.3 miles',
      traffic: 'light',
      status: 'completed',
      actualTime: '10:42 AM'
    },
    {
      id: '2',
      destination: '89 Pine Avenue, Unit 304',
      eta: '11:30 AM',
      distance: '1.8 miles',
      traffic: 'moderate',
      status: 'current',
      actualTime: null
    },
    {
      id: '3',
      destination: '256 Maple Drive, Suite 12',
      eta: '1:15 PM',
      distance: '4.2 miles',
      traffic: 'light',
      status: 'pending',
      actualTime: null
    }
  ];

  const navigationMetrics = {
    totalDistance: 12.7,
    estimatedFuelCost: 4.23,
    totalTime: '3h 25m',
    efficiency: 87,
    onTimeRate: 94
  };

  const getTrafficColor = (traffic: string) => {
    switch (traffic) {
      case 'light': return 'text-green-400';
      case 'moderate': return 'text-yellow-400';
      case 'heavy': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const startNavigation = (destination: string) => {
    setIsNavigating(true);
    // Simulate navigation
    setTimeout(() => {
      setIsNavigating(false);
    }, 5000);
  };

  return (
    <div className="space-y-6">
      {/* Navigation Header */}
      <div className="text-center space-y-2">
        <h3 className="text-white text-lg font-semibold flex items-center justify-center gap-2">
          <Navigation className="h-5 w-5" />
          Smart GPS Navigation
        </h3>
        <p className="text-white/70">AI-optimized routing with real-time traffic and efficiency tracking</p>
      </div>

      {/* Current Navigation Status */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          {isNavigating ? (
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto bg-blue-600 rounded-full flex items-center justify-center animate-pulse">
                <Navigation className="h-10 w-10 text-white" />
              </div>
              <div>
                <h4 className="text-white font-semibold">Navigating to Destination</h4>
                <p className="text-white/70">89 Pine Avenue, Unit 304</p>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold text-white">1.8 mi</div>
                  <div className="text-white/60 text-sm">Distance</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-white">12 min</div>
                  <div className="text-white/60 text-sm">ETA</div>
                </div>
                <div>
                  <div className="text-xl font-bold text-green-400">Light</div>
                  <div className="text-white/60 text-sm">Traffic</div>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="border-white/20 text-white hover:bg-white/10"
                onClick={() => setIsNavigating(false)}
              >
                End Navigation
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <h4 className="text-white font-semibold text-center">Ready for Navigation</h4>
              
              {/* Route Optimization Options */}
              <div className="space-y-2">
                <label className="text-white/70 text-sm">Route Optimization</label>
                <div className="grid grid-cols-3 gap-2">
                  {['optimal', 'fastest', 'shortest'].map((option) => (
                    <Button
                      key={option}
                      size="sm"
                      variant={routeOptimization === option ? 'default' : 'outline'}
                      className={routeOptimization === option 
                        ? 'bg-blue-600 hover:bg-blue-700' 
                        : 'border-white/20 text-white hover:bg-white/10'
                      }
                      onClick={() => setRouteOptimization(option)}
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => startNavigation('Next Job')}
                >
                  <Route className="h-4 w-4 mr-2" />
                  Next Job
                </Button>
                <Button 
                  variant="outline" 
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Current Location
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Today's Routes */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Route className="h-5 w-5" />
            Today's Route Schedule
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {todayRoutes.map((route) => (
            <div key={route.id} className="p-3 bg-white/5 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-400" />
                  <span className="text-white font-medium">{route.destination}</span>
                </div>
                <Badge 
                  variant="outline" 
                  className={
                    route.status === 'completed' ? 'border-green-400 text-green-400' :
                    route.status === 'current' ? 'border-blue-400 text-blue-400' :
                    'border-gray-400 text-gray-400'
                  }
                >
                  {route.status}
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-white/60">ETA</span>
                  <div className="text-white">{route.eta}</div>
                </div>
                <div>
                  <span className="text-white/60">Distance</span>
                  <div className="text-white">{route.distance}</div>
                </div>
                <div>
                  <span className="text-white/60">Traffic</span>
                  <div className={getTrafficColor(route.traffic)}>{route.traffic}</div>
                </div>
              </div>
              {route.status === 'current' && (
                <Button 
                  size="sm" 
                  className="bg-blue-600 hover:bg-blue-700 w-full mt-2"
                  onClick={() => startNavigation(route.destination)}
                >
                  <Navigation className="h-3 w-3 mr-2" />
                  Start Navigation
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Navigation Analytics */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Navigation Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Route className="h-4 w-4 text-blue-400" />
                <span className="text-xl font-bold text-white">{navigationMetrics.totalDistance} mi</span>
              </div>
              <div className="text-white/60 text-sm">Total Distance</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Clock className="h-4 w-4 text-green-400" />
                <span className="text-xl font-bold text-white">{navigationMetrics.totalTime}</span>
              </div>
              <div className="text-white/60 text-sm">Total Time</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Fuel className="h-4 w-4 text-orange-400" />
                <span className="text-xl font-bold text-white">${navigationMetrics.estimatedFuelCost}</span>
              </div>
              <div className="text-white/60 text-sm">Fuel Cost</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Zap className="h-4 w-4 text-yellow-400" />
                <span className="text-xl font-bold text-white">{navigationMetrics.efficiency}%</span>
              </div>
              <div className="text-white/60 text-sm">Efficiency</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendingUp className="h-4 w-4 text-purple-400" />
                <span className="text-xl font-bold text-white">{navigationMetrics.onTimeRate}%</span>
              </div>
              <div className="text-white/60 text-sm">On-Time Rate</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Traffic Alerts */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-yellow-400" />
            <div>
              <h4 className="text-white font-medium">Traffic Alert</h4>
              <p className="text-white/70 text-sm">Heavy traffic detected on Main Street. Rerouting suggested for 8-minute time savings.</p>
            </div>
            <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700 ml-auto">
              Reroute
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GPSNavigationInterface;