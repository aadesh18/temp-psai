
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, TrendingUp, DollarSign, Clock } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const BenchmarkDashboard = () => {
  const benchmarkData = [
    { metric: 'Claims Approved in Full', yourValue: 96, industryAvg: 73, color: 'text-green-600' },
    { metric: 'Average Time to Payout', yourValue: 12, industryAvg: 45, unit: 'days', color: 'text-blue-600' },
    { metric: 'Settlement Amount vs. Ask', yourValue: 94, industryAvg: 78, color: 'text-purple-600' },
    { metric: 'Documentation Completeness', yourValue: 98, industryAvg: 65, color: 'text-orange-600' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2 text-white">
            <BarChart className="h-6 w-6 text-teal-600" />
            Insurance Benchmark Dashboard
          </h1>
          <p className="text-white">Owner-level ROI insights and performance metrics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {benchmarkData.map((item, index) => (
          <Card key={index} className="shadow-3d hover:shadow-3d-hover">
            <CardHeader>
              <CardTitle className="text-lg text-white">{item.metric}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">Your Performance</span>
                    <span className={`font-bold ${item.color === 'text-green-600' ? 'text-green-400' : item.color === 'text-blue-600' ? 'text-blue-400' : item.color === 'text-purple-600' ? 'text-purple-400' : 'text-orange-400'}`}>
                      {item.yourValue}{item.unit || '%'}
                    </span>
                  </div>
                  <Progress value={item.yourValue} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">Industry Average</span>
                    <span className="font-medium text-gray-400">
                      {item.industryAvg}{item.unit || '%'}
                    </span>
                  </div>
                  <Progress value={item.industryAvg} className="h-2 opacity-50" />
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <span className="text-sm text-green-400 font-medium">
                    {((item.yourValue - item.industryAvg) / item.industryAvg * 100).toFixed(0)}% above average
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-3d hover:shadow-3d-hover">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <DollarSign className="h-5 w-5 text-green-400" />
            Estimated Annual ROI
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
              <div className="text-3xl font-bold text-green-400">$127,000</div>
              <div className="text-sm text-gray-300">Additional claim recoveries</div>
            </div>
            <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
              <div className="text-3xl font-bold text-blue-400">67%</div>
              <div className="text-sm text-gray-300">Faster claim resolution</div>
            </div>
            <div className="p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
              <div className="text-3xl font-bold text-purple-400">23%</div>
              <div className="text-sm text-gray-300">Higher settlement rates</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BenchmarkDashboard;
