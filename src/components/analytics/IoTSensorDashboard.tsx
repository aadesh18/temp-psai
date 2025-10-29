import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Thermometer, 
  Droplets, 
  Zap,
  Wind,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Battery,
  Wifi,
  Plus
} from 'lucide-react';

const IoTSensorDashboard: React.FC = () => {
  const [sensors, setSensors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock IoT sensor data
    const mockSensors = [
      {
        id: '1',
        sensor_type: 'temperature',
        sensor_id: 'TEMP-001',
        location_description: 'HVAC Unit 1 - Main Building',
        last_reading: { value: 72.5, unit: '°F', timestamp: new Date() },
        battery_level: 85,
        signal_strength: 92,
        is_active: true,
        status: 'normal',
        alert_count: 0
      },
      {
        id: '2',
        sensor_type: 'humidity',
        sensor_id: 'HUM-002',
        location_description: 'Basement Storage Area',
        last_reading: { value: 68.2, unit: '%', timestamp: new Date() },
        battery_level: 45,
        signal_strength: 78,
        is_active: true,
        status: 'warning',
        alert_count: 1
      },
      {
        id: '3',
        sensor_type: 'electrical',
        sensor_id: 'ELEC-003',
        location_description: 'Main Electrical Panel',
        last_reading: { value: 240.8, unit: 'V', timestamp: new Date() },
        battery_level: 92,
        signal_strength: 95,
        is_active: true,
        status: 'normal',
        alert_count: 0
      },
      {
        id: '4',
        sensor_type: 'water_leak',
        sensor_id: 'LEAK-004',
        location_description: 'Kitchen Sink Area',
        last_reading: { value: 0, unit: 'detected', timestamp: new Date() },
        battery_level: 15,
        signal_strength: 65,
        is_active: false,
        status: 'critical',
        alert_count: 3
      }
    ];

    setSensors(mockSensors);
    setLoading(false);
  }, []);

  const getSensorIcon = (type: string) => {
    switch (type) {
      case 'temperature': return <Thermometer className="h-5 w-5" />;
      case 'humidity': return <Droplets className="h-5 w-5" />;
      case 'electrical': return <Zap className="h-5 w-5" />;
      case 'water_leak': return <Droplets className="h-5 w-5" />;
      default: return <Activity className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'border-green-400 text-green-400';
      case 'warning': return 'border-yellow-400 text-yellow-400';
      case 'critical': return 'border-red-400 text-red-400';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  const getBatteryColor = (level: number) => {
    if (level > 50) return 'text-green-400';
    if (level > 20) return 'text-yellow-400';
    return 'text-red-400';
  };

  const summaryStats = {
    total: sensors.length,
    active: sensors.filter(s => s.is_active).length,
    warnings: sensors.filter(s => s.status === 'warning').length,
    critical: sensors.filter(s => s.status === 'critical').length
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="animate-pulse">
                <div className="h-4 bg-white/20 rounded w-1/4 mb-2"></div>
                <div className="h-6 bg-white/20 rounded w-1/2 mb-4"></div>
                <div className="h-4 bg-white/20 rounded w-3/4"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-400" />
              <div>
                <p className="text-white/60 text-sm">Total Sensors</p>
                <p className="text-white font-semibold">{summaryStats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <div>
                <p className="text-white/60 text-sm">Active</p>
                <p className="text-white font-semibold">{summaryStats.active}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-400" />
              <div>
                <p className="text-white/60 text-sm">Warnings</p>
                <p className="text-white font-semibold">{summaryStats.warnings}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              <div>
                <p className="text-white/60 text-sm">Critical</p>
                <p className="text-white font-semibold">{summaryStats.critical}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Sensor Button */}
      <div className="flex justify-between items-center">
        <h3 className="text-white text-lg font-semibold">IoT Sensors</h3>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Sensor
        </Button>
      </div>

      {/* Sensors List */}
      <div className="space-y-4">
        {sensors.map((sensor) => (
          <Card key={sensor.id} className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-lg">
                    {getSensorIcon(sensor.sensor_type)}
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{sensor.sensor_id}</h4>
                    <p className="text-white/70 text-sm">{sensor.location_description}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={getStatusColor(sensor.status)}>
                    {sensor.status}
                  </Badge>
                  {sensor.alert_count > 0 && (
                    <Badge variant="outline" className="border-red-400 text-red-400">
                      {sensor.alert_count} alerts
                    </Badge>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="h-4 w-4 text-blue-400" />
                    <span className="text-white/80 text-sm">Current Reading</span>
                  </div>
                  <p className="text-white font-semibold text-lg">
                    {sensor.last_reading.value} {sensor.last_reading.unit}
                  </p>
                  <p className="text-white/60 text-xs">
                    {sensor.last_reading.timestamp.toLocaleTimeString()}
                  </p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Battery className="h-4 w-4 text-orange-400" />
                    <span className="text-white/80 text-sm">Battery</span>
                  </div>
                  <p className={`font-semibold text-lg ${getBatteryColor(sensor.battery_level)}`}>
                    {sensor.battery_level}%
                  </p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Wifi className="h-4 w-4 text-green-400" />
                    <span className="text-white/80 text-sm">Signal</span>
                  </div>
                  <p className="text-white font-semibold text-lg">{sensor.signal_strength}%</p>
                </div>

                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-purple-400" />
                    <span className="text-white/80 text-sm">Status</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {sensor.is_active ? (
                      <CheckCircle className="h-4 w-4 text-green-400" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-400" />
                    )}
                    <span className="text-white font-medium text-sm">
                      {sensor.is_active ? 'Active' : 'Offline'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-4 pt-4 border-t border-white/10">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  View History
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Configure
                </Button>
                <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                  Calibrate
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default IoTSensorDashboard;