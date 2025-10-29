import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Flame, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  FileText, 
  Calendar,
  Shield,
  Trees,
  Home,
  Droplets,
  Phone,
  MapPin
} from 'lucide-react';

const WildfireCompliance = () => {
  const [overallCompliance] = useState(76);

  const wildfireStandards = [
    {
      code: 'Defensible Space',
      title: 'Defensible Space Creation',
      description: 'Maintaining 30+ feet clearance around structures',
      compliance: 85,
      status: 'compliant',
      lastInspection: '2024-02-01',
      nextInspection: '2024-08-01',
      critical: true,
      details: 'Remove combustible vegetation, debris, and flammable materials within 30-foot zone'
    },
    {
      code: 'Building Hardening',
      title: 'Structure Fire Resistance',
      description: 'Fire-resistant materials and building modifications',
      compliance: 72,
      status: 'needs-attention',
      lastInspection: '2024-01-15',
      nextInspection: '2024-07-15',
      critical: true,
      details: 'Roofing, siding, vents, windows, and deck materials assessment'
    },
    {
      code: 'Vegetation Management',
      title: 'Extended Vegetation Control',
      description: 'Vegetation management beyond defensible space',
      compliance: 68,
      status: 'needs-attention',
      lastInspection: '2024-01-20',
      nextInspection: '2024-07-20',
      critical: false,
      details: 'Tree thinning, pruning, fire-resistant plant selection'
    },
    {
      code: 'Emergency Infrastructure',
      title: 'Emergency Response Access',
      description: 'Infrastructure to support emergency services',
      compliance: 89,
      status: 'compliant',
      lastInspection: '2024-02-10',
      nextInspection: '2024-08-10',
      critical: true,
      details: 'Address visibility, road access, water supply adequacy'
    },
    {
      code: 'Emergency Planning',
      title: 'Emergency Action Plans',
      description: 'Evacuation routes and communication procedures',
      compliance: 82,
      status: 'compliant',
      lastInspection: '2024-02-05',
      nextInspection: '2024-08-05',
      critical: true,
      details: 'Evacuation plans, communication systems, emergency protocols'
    },
    {
      code: 'Maintenance Program',
      title: 'Regular Inspections & Maintenance',
      description: 'Ongoing compliance monitoring and upkeep',
      compliance: 65,
      status: 'needs-attention',
      lastInspection: '2023-12-15',
      nextInspection: '2024-06-15',
      critical: false,
      details: 'Regular property inspections and fire safety maintenance'
    }
  ];

  const complianceCodes = [
    {
      code: 'NFPA 1141/1140',
      title: 'Fire Protection Infrastructure',
      description: 'Wildland, rural, and suburban area fire protection standards',
      status: 'active',
      applicability: 'All wildfire-prone properties'
    },
    {
      code: 'IWUIC',
      title: 'International Wildland-Urban Interface Code',
      description: 'Minimum requirements for wildfire protection in WUI areas',
      status: 'active',
      applicability: 'Wildland-urban interface properties'
    },
    {
      code: 'CA PRC § 4291',
      title: 'California Defensible Space',
      description: '100-foot defensible space requirement in SRA areas',
      status: 'state-specific',
      applicability: 'California State Responsibility Areas'
    }
  ];

  const buildingHardeningChecklist = [
    {
      category: 'Roofing',
      items: ['Class A fire-rated materials', 'Metal, tile, or slate preferred', 'No wood shake roofing'],
      compliance: 80
    },
    {
      category: 'Exterior Walls',
      items: ['Stucco or fiber cement siding', 'Brick veneer installation', 'Fire-resistant materials'],
      compliance: 70
    },
    {
      category: 'Vents & Openings',
      items: ['1/16" or 1/8" metal mesh screens', 'Attic vent protection', 'Crawl space vent covers'],
      compliance: 85
    },
    {
      category: 'Windows & Doors',
      items: ['Tempered glass windows', 'Multi-paned construction', 'Fire-rated door assemblies'],
      compliance: 75
    },
    {
      category: 'Decks & Attachments',
      items: ['Fire-resistant deck materials', 'Proper clearance maintenance', 'Enclosed eave protection'],
      compliance: 65
    }
  ];

  const upcomingTasks = [
    { task: 'Quarterly vegetation clearance', date: '2024-06-01', priority: 'high', type: 'Defensible Space' },
    { task: 'Annual building hardening assessment', date: '2024-07-15', priority: 'high', type: 'Structure' },
    { task: 'Emergency access road inspection', date: '2024-06-20', priority: 'medium', type: 'Infrastructure' },
    { task: 'Fire-resistant landscaping review', date: '2024-07-01', priority: 'medium', type: 'Vegetation' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliant':
        return 'bg-green-100 text-green-800';
      case 'needs-attention':
        return 'bg-yellow-100 text-yellow-800';
      case 'non-compliant':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'compliant':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'needs-attention':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'non-compliant':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-400" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Defensible Space':
        return <Trees className="h-4 w-4" />;
      case 'Structure':
        return <Home className="h-4 w-4" />;
      case 'Infrastructure':
        return <MapPin className="h-4 w-4" />;
      case 'Vegetation':
        return <Trees className="h-4 w-4" />;
      default:
        return <Shield className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Flame className="h-8 w-8 text-orange-500" />
            Wildfire Compliance Standards
          </h1>
          <p className="text-white/80">Comprehensive wildfire protection and compliance management</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-orange-100 text-orange-800">
            WUI Certified
          </Badge>
          <Button className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white">
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Overall Compliance */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-orange-600" />
            Overall Wildfire Compliance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Compliance Score</span>
              <span className="text-2xl font-bold text-orange-600">{overallCompliance}%</span>
            </div>
            <Progress value={overallCompliance} className="h-3" />
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-lg font-bold text-green-600">3</div>
                <div className="text-xs text-muted-foreground">Compliant Areas</div>
              </div>
              <div>
                <div className="text-lg font-bold text-yellow-600">3</div>
                <div className="text-xs text-muted-foreground">Need Attention</div>
              </div>
              <div>
                <div className="text-lg font-bold text-gray-600">6</div>
                <div className="text-xs text-muted-foreground">Total Standards</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Wildfire Standards */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-600" />
            Wildfire Protection Standards
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {wildfireStandards.map((standard, index) => (
              <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(standard.status)}
                    <div>
                      <div className="font-semibold flex items-center gap-2">
                        {standard.title}
                        {standard.critical && (
                          <Badge variant="outline" className="text-xs text-red-600 border-red-200">
                            Critical
                          </Badge>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground mb-2">{standard.description}</div>
                      <div className="text-xs text-muted-foreground italic">{standard.details}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-orange-600">{standard.compliance}%</div>
                    <Badge className={getStatusColor(standard.status)}>
                      {standard.status.replace('-', ' ')}
                    </Badge>
                  </div>
                </div>
                
                <Progress value={standard.compliance} className="h-2 mb-3" />
                
                <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground">
                  <div>
                    <span className="font-medium">Last Inspection:</span> {standard.lastInspection}
                  </div>
                  <div>
                    <span className="font-medium">Next Due:</span> {standard.nextInspection}
                  </div>
                </div>
                
                <div className="flex justify-end gap-2 mt-3">
                  <Button variant="outline" size="sm">
                    <FileText className="h-3 w-3 mr-1" />
                    View Details
                  </Button>
                  <Button variant="outline" size="sm">
                    <Calendar className="h-3 w-3 mr-1" />
                    Schedule
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Building Hardening Checklist */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Home className="h-5 w-5 text-blue-600" />
            Building Hardening Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {buildingHardeningChecklist.map((category, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold">{category.category}</h4>
                  <div className="text-right">
                    <div className="text-sm font-bold text-blue-600">{category.compliance}%</div>
                    <Progress value={category.compliance} className="h-1 w-16" />
                  </div>
                </div>
                <ul className="space-y-1">
                  {category.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                      <div className="w-1 h-1 bg-gray-400 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Applicable Codes */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-purple-600" />
            Relevant Standards & Codes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {complianceCodes.map((code, index) => (
              <div key={index} className="border rounded-lg p-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold text-sm flex items-center gap-2">
                      {code.code} - {code.title}
                      <Badge variant="outline" className={
                        code.status === 'active' ? 'text-green-600 border-green-200' :
                        code.status === 'state-specific' ? 'text-blue-600 border-blue-200' :
                        'text-gray-600 border-gray-200'
                      }>
                        {code.status}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">{code.description}</div>
                    <div className="text-xs text-muted-foreground mt-1 italic">
                      Applies to: {code.applicability}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Tasks */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-green-600" />
            Upcoming Wildfire Protection Tasks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingTasks.map((task, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    task.priority === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                  }`} />
                  {getCategoryIcon(task.type)}
                  <div>
                    <div className="font-medium text-sm">{task.task}</div>
                    <div className="text-xs text-muted-foreground">Due: {task.date} • {task.type}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={
                    task.priority === 'high' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                  }>
                    {task.priority} priority
                  </Badge>
                  <Button variant="outline" size="sm">
                    Schedule
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WildfireCompliance;