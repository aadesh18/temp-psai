
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Eye, 
  Activity, 
  Thermometer, 
  Zap, 
  Gauge, 
  ArrowLeft,
  AlertTriangle,
  CheckCircle,
  Clock,
  Settings,
  Wifi,
  WifiOff
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EquipmentMonitoring = () => {
  const navigate = useNavigate();
  const [selectedBuilding, setSelectedBuilding] = useState('all');

  const equipment = [
    {
      id: 1,
      name: 'HVAC Unit A-1',
      type: 'HVAC',
      location: 'Building A - Rooftop',
      status: 'normal',
      health: 92,
      temperature: 72,
      vibration: 0.8,
      powerConsumption: 4.2,
      efficiency: 94,
      iotConnected: true,
      lastMaintenance: '2024-01-15',
      nextMaintenance: '2024-03-15'
    },
    {
      id: 2,
      name: 'Elevator Motor B-2',
      type: 'Elevator',
      location: 'Building B - Basement',
      status: 'warning',
      health: 78,
      temperature: 85,
      vibration: 2.1,
      powerConsumption: 8.7,
      efficiency: 87,
      iotConnected: true,
      lastMaintenance: '2024-01-10',
      nextMaintenance: '2024-02-28'
    },
    {
      id: 3,
      name: 'Boiler System C-1',
      type: 'Boiler',
      location: 'Building C - Mechanical Room',
      status: 'critical',
      health: 65,
      temperature: 195,
      vibration: 1.5,
      powerConsumption: 12.3,
      efficiency: 78,
      iotConnected: false,
      lastMaintenance: '2024-01-01',
      nextMaintenance: '2024-02-15'
    }
  ];

  const buildings = ['all', 'Building A', 'Building B', 'Building C'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'normal': return <CheckCircle className="h-4 w-4" />;
      case 'warning': return <AlertTriangle className="h-4 w-4" />;
      case 'critical': return <AlertTriangle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getHealthColor = (health: number) => {
    if (health >= 85) return 'text-green-600';
    if (health >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredEquipment = selectedBuilding === 'all' 
    ? equipment 
    : equipment.filter(item => item.location.includes(selectedBuilding));

  const overallStats = {
    total: equipment.length,
    normal: equipment.filter(e => e.status === 'normal').length,
    warning: equipment.filter(e => e.status === 'warning').length,
    critical: equipment.filter(e => e.status === 'critical').length,
    iotConnected: equipment.filter(e => e.iotConnected).length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button 
            variant="outline" 
            onClick={() => navigate('/maintenance')}
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Hub
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Eye className="h-8 w-8" />
              Equipment Monitoring
            </h1>
            <p className="text-white/80">Real-time IoT equipment health monitoring</p>
          </div>
        </div>
        <div className="flex gap-2">
          <select
            value={selectedBuilding}
            onChange={(e) => setSelectedBuilding(e.target.value)}
            className="px-3 py-2 border rounded-md text-sm bg-white/10 border-white/20 text-white"
          >
            {buildings.map(building => (
              <option key={building} value={building} className="text-black">
                {building === 'all' ? 'All Buildings' : building}
              </option>
            ))}
          </select>
          <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
            <Settings className="h-4 w-4 mr-2" />
            Configure Alerts
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold">{overallStats.total}</div>
            <div className="text-sm text-muted-foreground">Total Equipment</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{overallStats.normal}</div>
            <div className="text-sm text-muted-foreground">Normal</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">{overallStats.warning}</div>
            <div className="text-sm text-muted-foreground">Warning</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{overallStats.critical}</div>
            <div className="text-sm text-muted-foreground">Critical</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{overallStats.iotConnected}</div>
            <div className="text-sm text-muted-foreground">IoT Connected</div>
          </CardContent>
        </Card>
      </div>

      {/* Equipment Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredEquipment.map((item) => (
          <Card key={item.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {item.name}
                    {item.iotConnected ? (
                      <Wifi className="h-4 w-4 text-green-600" />
                    ) : (
                      <WifiOff className="h-4 w-4 text-red-600" />
                    )}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">{item.location}</p>
                  <Badge variant="outline" className="mt-1">
                    {item.type}
                  </Badge>
                </div>
                <div className="text-right">
                  <Badge className={getStatusColor(item.status)}>
                    {getStatusIcon(item.status)}
                    <span className="ml-1 capitalize">{item.status}</span>
                  </Badge>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Health Score */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Health Score</span>
                  <span className={`font-bold ${getHealthColor(item.health)}`}>
                    {item.health}%
                  </span>
                </div>
                <Progress value={item.health} className="h-2" />
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                  <Thermometer className="h-4 w-4 text-red-500" />
                  <div>
                    <div className="text-xs text-muted-foreground">Temperature</div>
                    <div className="text-sm font-medium">{item.temperature}°F</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                  <Activity className="h-4 w-4 text-blue-500" />
                  <div>
                    <div className="text-xs text-muted-foreground">Vibration</div>
                    <div className="text-sm font-medium">{item.vibration} mm/s</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                  <Zap className="h-4 w-4 text-yellow-500" />
                  <div>
                    <div className="text-xs text-muted-foreground">Power (kW)</div>
                    <div className="text-sm font-medium">{item.powerConsumption}</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                  <Gauge className="h-4 w-4 text-green-500" />
                  <div>
                    <div className="text-xs text-muted-foreground">Efficiency</div>
                    <div className="text-sm font-medium">{item.efficiency}%</div>
                  </div>
                </div>
              </div>

              {/* Maintenance Info */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-muted-foreground">Last Maintenance:</span>
                  <p className="font-medium">{new Date(item.lastMaintenance).toLocaleDateString()}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Next Maintenance:</span>
                  <p className="font-medium">{new Date(item.nextMaintenance).toLocaleDateString()}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button size="sm" className="flex-1">
                  View Details
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  Schedule Maintenance
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* IoT Integration Info */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wifi className="h-5 w-5 text-blue-600" />
            IoT Integration Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4">
              <div className="text-2xl font-bold text-blue-600 mb-2">
                {Math.round((overallStats.iotConnected / overallStats.total) * 100)}%
              </div>
              <div className="text-sm text-muted-foreground">Equipment Connected</div>
            </div>
            
            <div className="text-center p-4">
              <div className="text-2xl font-bold text-green-600 mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Real-time Monitoring</div>
            </div>
            
            <div className="text-center p-4">
              <div className="text-2xl font-bold text-purple-600 mb-2">15 min</div>
              <div className="text-sm text-muted-foreground">Alert Response Time</div>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-white rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Next Steps:</strong> Connect remaining equipment to IoT sensors for complete monitoring coverage. 
              This will enable predictive maintenance and reduce unexpected failures by up to 85%.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EquipmentMonitoring;
