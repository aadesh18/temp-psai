
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ScoreHistory } from '@/types/lender';

interface HistoricalTrendsChartProps {
  data: ScoreHistory[];
  className?: string;
}

const HistoricalTrendsChart: React.FC<HistoricalTrendsChartProps> = ({
  data,
  className = ''
}) => {
  const formatData = data.map(item => ({
    ...item,
    date: new Date(item.date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    })
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/90 p-3 rounded-lg border border-white/20 shadow-lg">
          <p className="text-white font-medium">{`Date: ${label}`}</p>
          <p className="text-blue-400">
            {`Risk Score: ${payload[0].value}`}
          </p>
          {payload[0].payload.triggerEvent && (
            <p className="text-gray-400 text-sm">
              {`Event: ${payload[0].payload.triggerEvent}`}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className={`shadow-3d hover:shadow-3d-hover transition-all duration-300 ${className}`}>
      <CardHeader>
        <CardTitle className="text-lg font-bold text-white">Risk Score Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={formatData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="date" 
                stroke="#9CA3AF"
                fontSize={12}
              />
              <YAxis 
                domain={[300, 850]}
                stroke="#9CA3AF"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#3B82F6" 
                strokeWidth={3}
                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#3B82F6', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-white">
              {Math.max(...data.map(d => d.score))}
            </div>
            <div className="text-xs text-gray-400">Peak Score</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">
              {data.length > 0 ? data[data.length - 1].score : 0}
            </div>
            <div className="text-xs text-gray-400">Current Score</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">
              {data.length > 1 ? 
                (data[data.length - 1].score - data[data.length - 2].score > 0 ? '+' : '') +
                (data[data.length - 1].score - data[data.length - 2].score) : 0}
            </div>
            <div className="text-xs text-gray-400">Change</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HistoricalTrendsChart;
