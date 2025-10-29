
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { TrendingUp, TrendingDown, Minus, ExternalLink } from 'lucide-react';

interface VendorPerformanceGridProps {
  timeframe: string;
  selectedVendorId?: string;
  selectedPropertyId?: string;
}

const VendorPerformanceGrid: React.FC<VendorPerformanceGridProps> = ({
  timeframe,
  selectedVendorId,
  selectedPropertyId
}) => {
  // Mock data for vendor performance - updated to 0-100 scale
  const vendors = [
    {
      id: '1',
      name: 'Elite Restoration Services',
      category: 'restoration',
      overallScore: 92,
      trend: 'improving',
      responseTime: 89,
      customerSat: 95,
      completionRate: 98,
      costEfficiency: 87,
      jobs: 45
    },
    {
      id: '2',
      name: 'Rapid HVAC Solutions',
      category: 'hvac',
      overallScore: 84,
      trend: 'stable',
      responseTime: 82,
      customerSat: 88,
      completionRate: 94,
      costEfficiency: 81,
      jobs: 32
    },
    {
      id: '3',
      name: 'FireGuard Systems',
      category: 'fire',
      overallScore: 78,
      trend: 'declining',
      responseTime: 75,
      customerSat: 80,
      completionRate: 89,
      costEfficiency: 79,
      jobs: 28
    }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'declining':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 font-semibold';
    if (score >= 80) return 'text-blue-600 font-semibold';
    if (score >= 70) return 'text-yellow-600 font-semibold';
    return 'text-red-600 font-semibold';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return <Badge className="bg-green-100 text-green-800">Excellent</Badge>;
    if (score >= 80) return <Badge className="bg-blue-100 text-blue-800">Good</Badge>;
    if (score >= 70) return <Badge className="bg-yellow-100 text-yellow-800">Fair</Badge>;
    return <Badge className="bg-red-100 text-red-800">Poor</Badge>;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>22-Point Performance Analysis</CardTitle>
          <p className="text-sm text-muted-foreground">
            Comprehensive vendor performance tracking across all {timeframe} metrics (0-100 scale)
          </p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vendor</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Overall Score</TableHead>
                  <TableHead>Trend</TableHead>
                  <TableHead>Response Time</TableHead>
                  <TableHead>Customer Satisfaction</TableHead>
                  <TableHead>Completion Rate</TableHead>
                  <TableHead>Cost Efficiency</TableHead>
                  <TableHead>Jobs ({timeframe})</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vendors.map((vendor) => (
                  <TableRow key={vendor.id}>
                    <TableCell className="font-medium">{vendor.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {vendor.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={getScoreColor(vendor.overallScore)}>
                          {vendor.overallScore}
                        </span>
                        {getScoreBadge(vendor.overallScore)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(vendor.trend)}
                        <span className="capitalize text-sm">{vendor.trend}</span>
                      </div>
                    </TableCell>
                    <TableCell className={getScoreColor(vendor.responseTime)}>
                      {vendor.responseTime}
                    </TableCell>
                    <TableCell className={getScoreColor(vendor.customerSat)}>
                      {vendor.customerSat}
                    </TableCell>
                    <TableCell>
                      <span className={vendor.completionRate >= 95 ? 'text-green-600 font-semibold' : 
                                     vendor.completionRate >= 90 ? 'text-blue-600 font-semibold' : 
                                     'text-red-600 font-semibold'}>
                        {vendor.completionRate}%
                      </span>
                    </TableCell>
                    <TableCell className={getScoreColor(vendor.costEfficiency)}>
                      {vendor.costEfficiency}
                    </TableCell>
                    <TableCell>{vendor.jobs}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Top Performer</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold">Elite Restoration</div>
            <div className="text-2xl font-bold text-green-600">92</div>
            <div className="text-xs text-muted-foreground">Overall Score</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Needs Attention</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-semibold">FireGuard Systems</div>
            <div className="text-2xl font-bold text-red-600">78</div>
            <div className="text-xs text-muted-foreground">Declining Trend</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Average Response</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82</div>
            <div className="text-xs text-muted-foreground">Response Time Score</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Customer Satisfaction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">88</div>
            <div className="text-xs text-muted-foreground">Average CSAT</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VendorPerformanceGrid;
