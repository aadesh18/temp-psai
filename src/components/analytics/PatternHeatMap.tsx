import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { LossPattern } from '@/types/analytics';
import { TrendingUp, MapPin, AlertTriangle } from 'lucide-react';

interface PatternHeatMapProps {
  patterns: LossPattern[];
}

const PatternHeatMap: React.FC<PatternHeatMapProps> = ({ patterns }) => {
  // Group patterns by property and calculate intensity
  const heatMapData = patterns.reduce((acc, pattern) => {
    const key = pattern.property_id || 'unassigned';
    if (!acc[key]) {
      acc[key] = {
        property_id: key,
        patterns: [],
        total_cost: 0,
        occurrence_count: 0,
        risk_level: 'low' as const,
        intensity: 0
      };
    }
    
    acc[key].patterns.push(pattern);
    acc[key].total_cost += pattern.total_cost;
    acc[key].occurrence_count += pattern.occurrence_count;
    
    // Calculate intensity based on cost and frequency
    const costWeight = pattern.total_cost / 10000; // Normalize cost
    const frequencyWeight = pattern.occurrence_count / 10; // Normalize frequency
    acc[key].intensity += (costWeight + frequencyWeight) * (pattern.severity_score / 10);
    
    // Update risk level to highest found
    if (pattern.risk_level === 'critical') acc[key].risk_level = 'critical';
    else if (pattern.risk_level === 'high' && acc[key].risk_level !== 'critical') acc[key].risk_level = 'high';
    else if (pattern.risk_level === 'medium' && !['critical', 'high'].includes(acc[key].risk_level)) acc[key].risk_level = 'medium';
    
    return acc;
  }, {} as Record<string, any>);

  const heatMapArray = Object.values(heatMapData);
  const maxIntensity = Math.max(...heatMapArray.map(item => item.intensity));

  const getIntensityColor = (intensity: number, riskLevel: string) => {
    const normalizedIntensity = intensity / maxIntensity;
    
    if (riskLevel === 'critical') {
      return `rgba(239, 68, 68, ${0.3 + normalizedIntensity * 0.7})`; // red
    } else if (riskLevel === 'high') {
      return `rgba(245, 101, 101, ${0.2 + normalizedIntensity * 0.6})`; // orange-red
    } else if (riskLevel === 'medium') {
      return `rgba(251, 191, 36, ${0.1 + normalizedIntensity * 0.5})`; // yellow
    } else {
      return `rgba(34, 197, 94, ${0.1 + normalizedIntensity * 0.3})`; // green
    }
  };

  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel) {
      case 'critical': return <AlertTriangle className="h-4 w-4 text-red-400" />;
      case 'high': return <TrendingUp className="h-4 w-4 text-orange-400" />;
      default: return <MapPin className="h-4 w-4 text-blue-400" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Property Risk Heat Map
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {heatMapArray.map((item, index) => (
              <div
                key={item.property_id}
                className="relative p-4 rounded-lg border border-border transition-all hover:shadow-lg cursor-pointer"
                style={{ backgroundColor: getIntensityColor(item.intensity, item.risk_level) }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {getRiskIcon(item.risk_level)}
                    <span className="font-semibold text-foreground">
                      Property {item.property_id === 'unassigned' ? 'Unassigned' : item.property_id.slice(-8)}
                    </span>
                  </div>
                  <Badge variant={item.risk_level === 'critical' ? 'destructive' : 'secondary'}>
                    {item.risk_level}
                  </Badge>
                </div>
                
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Patterns:</span>
                    <span className="font-medium text-foreground">{item.patterns.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Occurrences:</span>
                    <span className="font-medium text-foreground">{item.occurrence_count}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Cost:</span>
                    <span className="font-medium text-foreground">${item.total_cost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Intensity:</span>
                    <span className="font-medium text-foreground">{item.intensity.toFixed(1)}</span>
                  </div>
                </div>

                {/* Pattern types preview */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {[...new Set(item.patterns.map((p: LossPattern) => p.pattern_type))]
                    .slice(0, 3)
                    .map((type: string) => (
                      <Badge key={type} variant="outline" className="text-xs">
                        {type.replace('_', ' ')}
                      </Badge>
                    ))}
                  {item.patterns.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{item.patterns.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>

          {heatMapArray.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No pattern data available for heat map visualization</p>
            </div>
          )}

          {/* Legend */}
          {heatMapArray.length > 0 && (
            <div className="mt-6 p-4 bg-accent/20 rounded-lg">
              <h4 className="font-semibold mb-2 text-foreground">Heat Map Legend</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-green-400/30 border"></div>
                  <span className="text-muted-foreground">Low Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-yellow-400/40 border"></div>
                  <span className="text-muted-foreground">Medium Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-orange-400/50 border"></div>
                  <span className="text-muted-foreground">High Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-red-400/60 border"></div>
                  <span className="text-muted-foreground">Critical Risk</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Intensity calculated from cost impact, frequency, and severity scores
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default PatternHeatMap;