
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, AlertTriangle, Plus, Search, Filter, Clock, MapPin, CheckCircle, Bell } from 'lucide-react';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert as AlertType } from '@/types';
import { alerts, getPropertyById } from '@/data/mock-data';

const Alerts: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  // Filter alerts based on search, type, and status
  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.message.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = typeFilter === 'all' || alert.type === typeFilter;
    
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'active' && alert.isActive) || 
      (statusFilter === 'resolved' && !alert.isActive);
    
    return matchesSearch && matchesType && matchesStatus;
  });
  
  const getPropertyName = (propertyId: string): string => {
    const property = getPropertyById(propertyId);
    return property ? property.name : 'Unknown Property';
  };
  
  const getAlertTypeIcon = (type: string) => {
    return type === 'drill' ? 
      <AlertCircle className="h-4 w-4 text-green-400" /> : 
      <AlertTriangle className="h-4 w-4 text-red-400" />;
  };

  const getSeverityColor = (type: string, isActive: boolean) => {
    if (!isActive) return 'bg-gray-700 text-gray-300';
    
    switch (type) {
      case 'fire':
      case 'security':
        return 'bg-red-600 text-white';
      case 'flood':
        return 'bg-blue-600 text-white';
      case 'power':
        return 'bg-yellow-600 text-white';
      case 'weather':
        return 'bg-orange-600 text-white';
      case 'drill':
        return 'bg-green-600 text-white';
      default:
        return 'bg-gray-600 text-white';
    }
  };

  // Summary stats
  const activeAlerts = filteredAlerts.filter(alert => alert.isActive).length;
  const resolvedAlerts = filteredAlerts.filter(alert => !alert.isActive).length;
  const criticalAlerts = filteredAlerts.filter(alert => 
    alert.isActive && ['fire', 'security', 'flood'].includes(alert.type)
  ).length;
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-3">Emergency Alerts</h1>
          <p className="text-gray-300 text-lg">Monitor and manage emergency alerts across all properties</p>
        </div>
        <Button 
          onClick={() => navigate('/alerts/create')}
          className="bg-red-600 hover:bg-red-700 shadow-3d-red hover:shadow-3d-red-hover"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Alert
        </Button>
      </div>

      {/* Alert Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300 transform hover:-translate-y-1">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold flex items-center text-white">
              <Bell className="h-5 w-5 mr-3 text-red-400" />
              Total Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-white mb-2">{filteredAlerts.length}</div>
            <p className="text-sm text-gray-400 font-medium">All time alerts</p>
          </CardContent>
        </Card>

        <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300 transform hover:-translate-y-1">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold flex items-center text-white">
              <AlertTriangle className="h-5 w-5 mr-3 text-red-400" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-red-400 mb-2">{activeAlerts}</div>
            <p className="text-sm text-red-300 font-medium">Require attention</p>
          </CardContent>
        </Card>

        <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300 transform hover:-translate-y-1">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold flex items-center text-white">
              <CheckCircle className="h-5 w-5 mr-3 text-red-400" />
              Resolved
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-green-400 mb-2">{resolvedAlerts}</div>
            <p className="text-sm text-green-300 font-medium">Successfully handled</p>
          </CardContent>
        </Card>

        <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300 transform hover:-translate-y-1">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold flex items-center text-white">
              <AlertCircle className="h-5 w-5 mr-3 text-red-400" />
              Critical
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-orange-400 mb-2">{criticalAlerts}</div>
            <p className="text-sm text-orange-300 font-medium">High priority</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="shadow-3d hover:shadow-3d-hover">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search alerts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-800 border-gray-600 text-white placeholder:text-gray-400"
              />
            </div>
            
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-600">
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="fire">Fire</SelectItem>
                <SelectItem value="flood">Flood</SelectItem>
                <SelectItem value="power">Power Outage</SelectItem>
                <SelectItem value="weather">Weather</SelectItem>
                <SelectItem value="security">Security</SelectItem>
                <SelectItem value="drill">Drill</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-600">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
      
      {/* Alerts List */}
      <Card className="shadow-3d hover:shadow-3d-hover">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <Filter className="h-5 w-5 text-red-400" />
            <span>Alert History</span>
          </CardTitle>
        </CardHeader>
        
        <CardContent className="p-0">
          {filteredAlerts.length === 0 ? (
            <div className="p-8 text-center">
              <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <h2 className="text-xl font-medium mb-2 text-white">No alerts found</h2>
              <p className="text-gray-400 mb-6">
                {searchQuery || typeFilter !== 'all' || statusFilter !== 'all'
                  ? "Try adjusting your filters or search query"
                  : "You haven't created any alerts yet"}
              </p>
              <Button 
                onClick={() => navigate('/alerts/create')}
                className="bg-red-600 hover:bg-red-700 shadow-3d-red hover:shadow-3d-red-hover"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Alert
              </Button>
            </div>
          ) : (
            <div className="space-y-0">
              {filteredAlerts.map((alert, index) => (
                <div 
                  key={alert.id}
                  className={`p-6 hover:bg-gray-800/50 cursor-pointer transition-all duration-200 hover:scale-[1.01] ${
                    index !== filteredAlerts.length - 1 ? 'border-b border-gray-700' : ''
                  }`}
                  onClick={() => navigate(`/alerts/${alert.id}`)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="p-2 bg-gray-800/60 rounded-xl border border-gray-700/50 mt-1">
                        {getAlertTypeIcon(alert.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-white text-lg">
                            {alert.type.toUpperCase()} ALERT
                          </h3>
                          <Badge className={`${getSeverityColor(alert.type, alert.isActive)} font-medium`}>
                            {alert.isActive ? 'ACTIVE' : 'RESOLVED'}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 mb-3">
                          <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0" />
                          <p className="text-sm text-gray-300 font-medium">
                            {getPropertyName(alert.propertyId)}
                          </p>
                        </div>
                        <p className="text-gray-300 mb-3 leading-relaxed">{alert.message}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-400">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{new Date(alert.createdAt).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ml-4 flex flex-col gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-gray-800 border-gray-600 hover:bg-gray-700 text-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/properties/${alert.propertyId}`);
                        }}
                      >
                        View Property
                      </Button>
                      {alert.isActive && (
                        <Button
                          size="sm"
                          className="bg-red-600 hover:bg-red-700 shadow-3d-red"
                          onClick={(e) => {
                            e.stopPropagation();
                            // Handle resolve action
                          }}
                        >
                          Resolve
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Alerts;
