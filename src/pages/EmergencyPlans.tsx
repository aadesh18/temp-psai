import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Plus, Search, Filter, Clock, Download, Eye } from 'lucide-react';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { emergencyPlans, getPropertyById } from '@/data/mock-data';

const EmergencyPlans: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [propertyFilter, setPropertyFilter] = useState<string>('all');
  
  // Filter plans based on search, type, and property
  const filteredPlans = emergencyPlans.filter(plan => {
    const property = getPropertyById(plan.propertyId);
    const propertyName = property ? property.name : '';
    
    const matchesSearch = 
      plan.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      propertyName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesType = typeFilter === 'all' || plan.type === typeFilter;
    
    const matchesProperty = propertyFilter === 'all' || plan.propertyId === propertyFilter;
    
    return matchesSearch && matchesType && matchesProperty;
  });
  
  const properties = emergencyPlans
    .map(plan => getPropertyById(plan.propertyId))
    .filter((property): property is NonNullable<typeof property> => property !== undefined);
    
  const uniqueProperties = Array.from(new Set(properties.map(p => p.id)))
    .map(id => properties.find(p => p.id === id))
    .filter(Boolean);

  // Summary stats
  const totalPlans = filteredPlans.length;
  const plansByType = filteredPlans.reduce((acc, plan) => {
    acc[plan.type] = (acc[plan.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const mostCommonType = Object.entries(plansByType).sort(([,a], [,b]) => b - a)[0];
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-3">Emergency Plans</h1>
          <p className="text-gray-300 text-lg">Manage comprehensive emergency response plans for all properties</p>
        </div>
        <Button 
          onClick={() => navigate('/emergency-plan-builder')}
          className="bg-red-600 hover:bg-red-700 shadow-3d-red hover:shadow-3d-red-hover"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Plan
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300 transform hover:-translate-y-1">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold flex items-center text-white">
              <FileText className="h-5 w-5 mr-3 text-red-400" />
              Total Plans
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-white mb-2">{totalPlans}</div>
            <p className="text-sm text-gray-400 font-medium">Emergency response plans</p>
          </CardContent>
        </Card>

        <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300 transform hover:-translate-y-1">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold flex items-center text-white">
              <Filter className="h-5 w-5 mr-3 text-red-400" />
              Plan Types
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-blue-400 mb-2">{Object.keys(plansByType).length}</div>
            <p className="text-sm text-blue-300 font-medium">Different emergency types</p>
          </CardContent>
        </Card>

        <Card className="shadow-3d hover:shadow-3d-hover transition-all duration-300 transform hover:-translate-y-1">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold flex items-center text-white">
              <Clock className="h-5 w-5 mr-3 text-red-400" />
              Most Common
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400 mb-2 capitalize">
              {mostCommonType ? mostCommonType[0] : 'N/A'}
            </div>
            <p className="text-sm text-green-300 font-medium">
              {mostCommonType ? `${mostCommonType[1]} plans` : 'No plans yet'}
            </p>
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
                placeholder="Search emergency plans..."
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
                <SelectItem value="medical">Medical</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={propertyFilter} onValueChange={setPropertyFilter}>
              <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                <SelectValue placeholder="Filter by property" />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-600">
                <SelectItem value="all">All Properties</SelectItem>
                {uniqueProperties.map(property => (
                  <SelectItem key={property!.id} value={property!.id}>
                    {property!.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
      
      {/* Emergency Plans List */}
      <Card className="shadow-3d hover:shadow-3d-hover">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-white">
            <FileText className="h-5 w-5 text-red-400" />
            <span>Emergency Response Plans</span>
          </CardTitle>
        </CardHeader>
        
        <CardContent className="p-0">
          {filteredPlans.length === 0 ? (
            <div className="p-8 text-center">
              <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
              <h2 className="text-xl font-medium mb-2 text-white">No emergency plans found</h2>
              <p className="text-gray-400 mb-6">
                {searchQuery || typeFilter !== 'all' || propertyFilter !== 'all'
                  ? "Try adjusting your filters or search query"
                  : "Create your first emergency plan to get started"}
              </p>
              <Button 
                onClick={() => navigate('/emergency-plan-builder')}
                className="bg-red-600 hover:bg-red-700 shadow-3d-red hover:shadow-3d-red-hover"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Plan
              </Button>
            </div>
          ) : (
            <div className="space-y-0">
              {filteredPlans.map((plan, index) => {
                const property = getPropertyById(plan.propertyId);
                
                return (
                  <div 
                    key={plan.id}
                    className={`p-6 hover:bg-gray-800/50 cursor-pointer transition-all duration-200 hover:scale-[1.01] ${
                      index !== filteredPlans.length - 1 ? 'border-b border-gray-700' : ''
                    }`}
                    onClick={() => navigate(`/emergency-plans/${plan.id}`)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="p-2 bg-gray-800/60 rounded-xl border border-gray-700/50 mt-1">
                          <FileText className="h-4 w-4 text-red-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-white text-lg capitalize">
                              {plan.type} Emergency Plan
                            </h3>
                            <Badge className="bg-blue-600 text-white font-medium">
                              {plan.steps.length} Steps
                            </Badge>
                          </div>
                          <p className="text-gray-300 mb-3">
                            {property ? property.name : 'Unknown Property'}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-gray-400">
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              <span>Updated {new Date(plan.updatedAt).toLocaleDateString()}</span>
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
                            // Simulate PDF generation
                            alert('Downloading PDF...');
                          }}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download PDF
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="bg-gray-800 border-gray-600 hover:bg-gray-700 text-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/properties/${plan.propertyId}`);
                          }}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Property
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default EmergencyPlans;
