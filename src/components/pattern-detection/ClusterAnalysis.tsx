import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Layers } from 'lucide-react';
import { PatternCluster } from '@/types/pattern-detection';
import { getRiskCategoryColor } from '@/utils/pattern-analysis';

interface ClusterAnalysisProps {
  clusters: PatternCluster[];
}

const ClusterAnalysis: React.FC<ClusterAnalysisProps> = ({ clusters }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Layers className="h-5 w-5" />
          Pattern Clusters
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {clusters.slice(0, 10).map((cluster, index) => (
            <div key={index} className="p-4 bg-accent/20 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="capitalize">
                    {cluster.pattern_type.replace('_', ' ')}
                  </Badge>
                  <Badge className={getRiskCategoryColor(cluster.risk_category)}>
                    {cluster.risk_category} risk
                  </Badge>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Patterns</div>
                  <div className="font-semibold text-foreground">
                    {cluster.patterns.length}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm mb-2">
                <div>
                  <span className="text-muted-foreground">Total Cost: </span>
                  <span className="font-medium">${cluster.total_cost.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Avg Severity: </span>
                  <span className="font-medium">{cluster.avg_severity.toFixed(1)}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Strength: </span>
                  <span className="font-medium">{(cluster.cluster_strength * 100).toFixed(1)}%</span>
                </div>
              </div>
              
              <Progress value={cluster.cluster_strength * 100} className="mb-2" />
              
              <div className="text-xs text-muted-foreground">
                Property: {cluster.property_id?.slice(-8) || 'Multiple'}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default ClusterAnalysis;