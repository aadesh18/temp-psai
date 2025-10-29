import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Layers, 
  Search, 
  Filter,
  MapPin,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Minus
} from 'lucide-react';
import { RiskLayer, PropertyRisk } from '@/pages/RiskMapping';

interface RiskLayerControlsProps {
  riskLayers: RiskLayer[];
  onToggleLayer: (layerId: string) => void;
  propertyRisks: PropertyRisk[];
  selectedProperty: PropertyRisk | null;
  onPropertySelect: (property: PropertyRisk | null) => void;
}

const RiskLayerControls: React.FC<RiskLayerControlsProps> = ({
  riskLayers,
  onToggleLayer,
  propertyRisks,
  selectedProperty,
  onPropertySelect
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState<'all' | 'low' | 'medium' | 'high' | 'extreme'>('all');

  const getRiskLevel = (riskScore: number) => {
    if (riskScore >= 80) return 'extreme';
    if (riskScore >= 60) return 'high';
    if (riskScore >= 40) return 'medium';
    return 'low';
  };

  const getRiskColor = (riskScore: number) => {
    if (riskScore >= 80) return 'text-red-500';
    if (riskScore >= 60) return 'text-orange-500';
    if (riskScore >= 40) return 'text-yellow-500';
    return 'text-green-500';
  };

  const getRiskBadgeVariant = (riskScore: number) => {
    if (riskScore >= 80) return 'destructive';
    if (riskScore >= 60) return 'secondary';
    return 'outline';
  };

  const filteredProperties = propertyRisks.filter(property => {
    const matchesSearch = property.propertyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRiskFilter = riskFilter === 'all' || getRiskLevel(property.risks.overall) === riskFilter;
    return matchesSearch && matchesRiskFilter;
  });

  const riskCounts = {
    extreme: propertyRisks.filter(p => p.risks.overall >= 80).length,
    high: propertyRisks.filter(p => p.risks.overall >= 60 && p.risks.overall < 80).length,
    medium: propertyRisks.filter(p => p.risks.overall >= 40 && p.risks.overall < 60).length,
    low: propertyRisks.filter(p => p.risks.overall < 40).length
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center gap-2 mb-4">
          <Layers className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">Risk Layers & Properties</h2>
        </div>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search properties..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Risk Filter */}
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={riskFilter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setRiskFilter('all')}
          >
            All ({propertyRisks.length})
          </Button>
          <Button
            variant={riskFilter === 'extreme' ? 'destructive' : 'outline'}
            size="sm"
            onClick={() => setRiskFilter('extreme')}
          >
            Extreme ({riskCounts.extreme})
          </Button>
          <Button
            variant={riskFilter === 'high' ? 'secondary' : 'outline'}
            size="sm"
            onClick={() => setRiskFilter('high')}
          >
            High ({riskCounts.high})
          </Button>
          <Button
            variant={riskFilter === 'medium' ? 'outline' : 'outline'}
            size="sm"
            onClick={() => setRiskFilter('medium')}
          >
            Medium ({riskCounts.medium})
          </Button>
          <Button
            variant={riskFilter === 'low' ? 'outline' : 'outline'}
            size="sm"
            onClick={() => setRiskFilter('low')}
          >
            Low ({riskCounts.low})
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {/* Risk Layers Section */}
          <Card className="bg-background/50 border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Risk Overlay Layers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {riskLayers.map((layer) => (
                <div key={layer.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50">
                  <div className="flex items-center gap-3">
                    <layer.icon className="h-4 w-4" style={{ color: layer.color }} />
                    <div>
                      <p className="text-sm font-medium">{layer.name}</p>
                      <Badge variant="outline" className="text-xs mt-1">
                        {layer.severity}
                      </Badge>
                    </div>
                  </div>
                  <Switch
                    checked={layer.enabled}
                    onCheckedChange={() => onToggleLayer(layer.id)}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Properties List */}
          <Card className="bg-background/50 border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Properties ({filteredProperties.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {filteredProperties.map((property) => (
                <div
                  key={property.propertyId}
                  className={`p-3 rounded-lg border cursor-pointer transition-all hover:bg-muted/50 ${
                    selectedProperty?.propertyId === property.propertyId
                      ? 'border-primary bg-primary/5'
                      : 'border-border/50'
                  }`}
                  onClick={() => onPropertySelect(property)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate">{property.propertyName}</h4>
                      <p className="text-xs text-muted-foreground truncate">{property.address}</p>
                    </div>
                    <div className="flex items-center gap-1 ml-2">
                      {property.risks.overall >= property.risks.overall ? (
                        <TrendingUp className="h-3 w-3 text-red-500" />
                      ) : property.risks.overall < property.risks.overall ? (
                        <TrendingDown className="h-3 w-3 text-green-500" />
                      ) : (
                        <Minus className="h-3 w-3 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Badge 
                      variant={getRiskBadgeVariant(property.risks.overall)}
                      className="text-xs"
                    >
                      Risk: {property.risks.overall}
                    </Badge>
                    
                    {property.activeAlerts > 0 && (
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3 text-red-500" />
                        <span className="text-xs text-red-500">{property.activeAlerts}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-1 mt-2 text-xs text-muted-foreground">
                    <div>Weather: <span className={getRiskColor(property.risks.weather)}>{property.risks.weather}</span></div>
                    <div>Fire: <span className={getRiskColor(property.risks.fire)}>{property.risks.fire}</span></div>
                    <div>Seismic: <span className={getRiskColor(property.risks.seismic)}>{property.risks.seismic}</span></div>
                    <div>Flood: <span className={getRiskColor(property.risks.flood)}>{property.risks.flood}</span></div>
                  </div>
                </div>
              ))}
              
              {filteredProperties.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <MapPin className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No properties found</p>
                  <p className="text-xs">Try adjusting your search or filters</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
};

export default RiskLayerControls;