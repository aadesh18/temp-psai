import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { 
  Layers, 
  Map, 
  Upload, 
  Download, 
  Settings,
  Database,
  Ruler,
  Calculator,
  MapPin,
  Building,
  Users,
  TreePine,
  Zap,
  AlertTriangle
} from 'lucide-react';
import { GISLayer } from '@/services/gisService';

interface GISLayersPanelProps {
  gisLayers: GISLayer[];
  onToggleLayer: (layerId: string) => void;
  onAnalysis: (type: string, params: any) => void;
  onImportData: (file: File) => void;
  onExportData: () => void;
}

const GISLayersPanel: React.FC<GISLayersPanelProps> = ({
  gisLayers,
  onToggleLayer,
  onAnalysis,
  onImportData,
  onExportData
}) => {
  const [selectedAnalysisTool, setSelectedAnalysisTool] = useState<string>('');
  const [bufferRadius, setBufferRadius] = useState('1000');

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'infrastructure': return Building;
      case 'demographics': return Users;
      case 'environment': return TreePine;
      case 'utilities': return Zap;
      case 'hazards': return AlertTriangle;
      default: return Map;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'infrastructure': return 'text-blue-500';
      case 'demographics': return 'text-purple-500';
      case 'environment': return 'text-green-500';
      case 'utilities': return 'text-orange-500';
      case 'hazards': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const layersByCategory = gisLayers.reduce((acc, layer) => {
    if (!acc[layer.category]) {
      acc[layer.category] = [];
    }
    acc[layer.category].push(layer);
    return acc;
  }, {} as Record<string, GISLayer[]>);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImportData(file);
    }
  };

  const handleAnalysis = (type: string) => {
    const params: any = {};
    
    switch (type) {
      case 'buffer':
        params.radius = parseFloat(bufferRadius);
        break;
      case 'elevation':
        params.includeContours = true;
        break;
      case 'demographics':
        params.includeIncome = true;
        params.includePopulation = true;
        break;
    }
    
    onAnalysis(type, params);
    setSelectedAnalysisTool(type);
  };

  return (
    <div className="h-full flex flex-col bg-background">
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center gap-2 mb-4">
          <Database className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">GIS Data Layers</h2>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4">
          <Tabs defaultValue="layers" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="layers">Layers</TabsTrigger>
              <TabsTrigger value="analysis">Analysis</TabsTrigger>
              <TabsTrigger value="tools">Tools</TabsTrigger>
            </TabsList>

            <TabsContent value="layers" className="space-y-4 mt-4">
              {Object.entries(layersByCategory).map(([category, layers]) => {
                const CategoryIcon = getCategoryIcon(category);
                return (
                  <Card key={category} className="bg-background/50 border-border/50">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <CategoryIcon className={`h-4 w-4 ${getCategoryColor(category)}`} />
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                        <Badge variant="outline" className="ml-auto">
                          {layers.length}
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {layers.map((layer) => (
                        <div key={layer.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50">
                          <div className="flex items-center gap-3">
                            <div 
                              className="w-4 h-4 rounded border-2" 
                              style={{ 
                                backgroundColor: layer.style.fillColor,
                                borderColor: layer.style.color,
                                opacity: layer.visible ? 1 : 0.3
                              }}
                            />
                            <div>
                              <p className="text-sm font-medium">{layer.name}</p>
                              <Badge variant="outline" className="text-xs mt-1">
                                {layer.type.toUpperCase()}
                              </Badge>
                            </div>
                          </div>
                          <Switch
                            checked={layer.visible}
                            onCheckedChange={() => onToggleLayer(layer.id)}
                          />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                );
              })}
            </TabsContent>

            <TabsContent value="analysis" className="space-y-4 mt-4">
              <Card className="bg-background/50 border-border/50">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Calculator className="h-4 w-4" />
                    Spatial Analysis Tools
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Buffer Analysis</label>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Radius (meters)"
                          value={bufferRadius}
                          onChange={(e) => setBufferRadius(e.target.value)}
                          className="flex-1"
                        />
                        <Button 
                          size="sm" 
                          onClick={() => handleAnalysis('buffer')}
                          variant={selectedAnalysisTool === 'buffer' ? 'default' : 'outline'}
                        >
                          <Ruler className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <Button 
                      variant={selectedAnalysisTool === 'elevation' ? 'default' : 'outline'}
                      className="w-full justify-start"
                      onClick={() => handleAnalysis('elevation')}
                    >
                      <MapPin className="h-4 w-4 mr-2" />
                      Elevation Analysis
                    </Button>

                    <Button 
                      variant={selectedAnalysisTool === 'demographics' ? 'default' : 'outline'}
                      className="w-full justify-start"
                      onClick={() => handleAnalysis('demographics')}
                    >
                      <Users className="h-4 w-4 mr-2" />
                      Demographics Analysis
                    </Button>

                    <Button 
                      variant={selectedAnalysisTool === 'distance' ? 'default' : 'outline'}
                      className="w-full justify-start"
                      onClick={() => handleAnalysis('distance')}
                    >
                      <Ruler className="h-4 w-4 mr-2" />
                      Distance Measurement
                    </Button>

                    <Button 
                      variant={selectedAnalysisTool === 'infrastructure' ? 'default' : 'outline'}
                      className="w-full justify-start"
                      onClick={() => handleAnalysis('infrastructure')}
                    >
                      <Building className="h-4 w-4 mr-2" />
                      Infrastructure Query
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {selectedAnalysisTool && (
                <Card className="bg-primary/5 border-primary/20">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Calculator className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Active Analysis</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {selectedAnalysisTool === 'buffer' && `Buffer analysis with ${bufferRadius}m radius`}
                      {selectedAnalysisTool === 'elevation' && 'Elevation analysis active'}
                      {selectedAnalysisTool === 'demographics' && 'Demographics analysis active'}
                      {selectedAnalysisTool === 'distance' && 'Distance measurement active'}
                      {selectedAnalysisTool === 'infrastructure' && 'Infrastructure query active'}
                    </p>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="mt-2"
                      onClick={() => setSelectedAnalysisTool('')}
                    >
                      Clear
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="tools" className="space-y-4 mt-4">
              <Card className="bg-background/50 border-border/50">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Data Management
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Import GIS Data</label>
                    <div className="flex gap-2">
                      <Input
                        type="file"
                        accept=".geojson,.json,.kml,.shp"
                        onChange={handleFileUpload}
                        className="flex-1"
                      />
                      <Button size="sm" variant="outline">
                        <Upload className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Supports: GeoJSON, KML, Shapefile
                    </p>
                  </div>

                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={onExportData}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export All Layers
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-background/50 border-border/50">
                <CardHeader>
                  <CardTitle className="text-sm">Layer Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Total Layers:</span>
                      <span className="font-medium">{gisLayers.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Active Layers:</span>
                      <span className="font-medium">{gisLayers.filter(l => l.visible).length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Analysis Tools:</span>
                      <span className="font-medium">5</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </ScrollArea>
    </div>
  );
};

export default GISLayersPanel;