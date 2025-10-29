
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  DollarSign, 
  TrendingDown, 
  Calculator, 
  PieChart,
  Building,
  Shield,
  Award,
  CheckCircle,
  BarChart3,
  Target
} from 'lucide-react';

const PremiumCalculator = () => {
  const [currentPremium, setCurrentPremium] = useState(125000);
  const [propertyValue, setPropertyValue] = useState(5000000);
  const [complianceScore] = useState(87);
  const [projectedSavings] = useState(24500);
  const [discountRate] = useState(19.6);

  const complianceFactors = [
    { name: 'FEMA Business Ready', weight: 25, status: 'certified', discount: 8.2 },
    { name: 'NFPA Fire Protection', weight: 20, status: 'compliant', discount: 6.1 },
    { name: 'AI Risk Monitoring', weight: 15, status: 'active', discount: 3.8 },
    { name: 'Emergency Response Plan', weight: 15, status: 'certified', discount: 3.2 },
    { name: 'Preventive Maintenance', weight: 10, status: 'optimized', discount: 2.1 },
    { name: 'Security Systems', weight: 10, status: 'enhanced', discount: 1.9 },
    { name: 'Environmental Controls', weight: 5, status: 'compliant', discount: 0.8 }
  ];

  const insurancePartners = [
    { name: 'AIG', discount: '15-25%', features: ['FEMA Recognition', 'AI Monitoring'] },
    { name: 'Zurich', discount: '12-22%', features: ['Risk Assessment', 'Digital Twin'] },
    { name: 'FM Global', discount: '18-28%', features: ['Loss Control', 'Compliance Tracking'] },
    { name: 'Chubb', discount: '10-20%', features: ['Premium Reduction', 'Claims Priority'] }
  ];

  const savingsBreakdown = [
    { category: 'Base Premium Reduction', amount: 15750, percentage: 12.6 },
    { category: 'FEMA Certification Bonus', amount: 5200, percentage: 4.2 },
    { category: 'NFPA Compliance Credit', amount: 3800, percentage: 3.0 },
    { category: 'AI Monitoring Discount', amount: 2500, percentage: 2.0 },
    { category: 'Risk Mitigation Bonus', amount: 1900, percentage: 1.5 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'certified':
        return 'bg-green-100 text-green-800';
      case 'compliant':
        return 'bg-blue-100 text-blue-800';
      case 'active':
        return 'bg-purple-100 text-purple-800';
      case 'optimized':
        return 'bg-orange-100 text-orange-800';
      case 'enhanced':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Calculator className="h-8 w-8" />
            Insurance Premium Calculator
          </h1>
          <p className="text-white/80">Calculate your potential insurance savings with compliance</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-green-100 text-green-800">
            {formatCurrency(projectedSavings)} Annual Savings
          </Badge>
          <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white">
            <Target className="h-4 w-4 mr-2" />
            Get Quote
          </Button>
        </div>
      </div>

      {/* Premium Input */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building className="h-5 w-5 text-blue-600" />
            Property Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="current-premium">Current Annual Premium</Label>
              <Input
                id="current-premium"
                type="number"
                value={currentPremium}
                onChange={(e) => setCurrentPremium(Number(e.target.value))}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="property-value">Property Value</Label>
              <Input
                id="property-value"
                type="number"
                value={propertyValue}
                onChange={(e) => setPropertyValue(Number(e.target.value))}
                className="mt-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Savings Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6 text-center">
            <TrendingDown className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-800">{formatCurrency(projectedSavings)}</div>
            <div className="text-sm text-green-700">Annual Savings</div>
            <div className="text-xs text-green-600 mt-1">{discountRate}% reduction</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardContent className="p-6 text-center">
            <Shield className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-800">{complianceScore}%</div>
            <div className="text-sm text-blue-700">Compliance Score</div>
            <div className="text-xs text-blue-600 mt-1">Above industry average</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
          <CardContent className="p-6 text-center">
            <Award className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-800">Gold</div>
            <div className="text-sm text-purple-700">Risk Rating</div>
            <div className="text-xs text-purple-600 mt-1">Preferred status</div>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Factors */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600" />
            Compliance Discount Factors
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {complianceFactors.map((factor, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg border">
                <div className="flex items-center gap-3 flex-1">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div className="flex-1">
                    <div className="font-medium">{factor.name}</div>
                    <div className="text-sm text-muted-foreground">Weight: {factor.weight}%</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className={getStatusColor(factor.status)}>
                    {factor.status}
                  </Badge>
                  <div className="text-right">
                    <div className="font-bold text-green-600">{factor.discount.toFixed(1)}%</div>
                    <div className="text-xs text-muted-foreground">discount</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Savings Breakdown */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PieChart className="h-5 w-5 text-orange-600" />
            Savings Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {savingsBreakdown.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{item.category}</span>
                  <div className="text-right">
                    <span className="font-bold text-green-600">{formatCurrency(item.amount)}</span>
                    <span className="text-xs text-muted-foreground ml-2">({item.percentage.toFixed(1)}%)</span>
                  </div>
                </div>
                <Progress value={item.percentage} className="h-2" />
              </div>
            ))}
            
            <div className="border-t pt-4 mt-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Total Annual Savings</span>
                <span className="text-xl font-bold text-green-600">{formatCurrency(projectedSavings)}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Insurance Partners */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-600" />
            Participating Insurance Partners
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {insurancePartners.map((partner, index) => (
              <div key={index} className="p-4 rounded-lg border hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="font-semibold text-lg">{partner.name}</div>
                  <Badge className="bg-green-100 text-green-800">
                    {partner.discount} discount
                  </Badge>
                </div>
                <div className="space-y-1">
                  {partner.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="h-3 w-3 text-green-500" />
                      {feature}
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3">
                  Get Quote from {partner.name}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* ROI Analysis */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <DollarSign className="h-5 w-5" />
            Return on Investment Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">6.2x</div>
              <div className="text-sm text-green-700">ROI Multiple</div>
              <div className="text-xs text-muted-foreground mt-1">Savings vs. investment</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">4.8</div>
              <div className="text-sm text-blue-700">Payback Period</div>
              <div className="text-xs text-muted-foreground mt-1">Months to break even</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{formatCurrency(projectedSavings * 5)}</div>
              <div className="text-sm text-purple-700">5-Year Savings</div>
              <div className="text-xs text-muted-foreground mt-1">Projected total benefit</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PremiumCalculator;
