
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, Zap, Target, TrendingUp, Users, Sparkles } from 'lucide-react';

const AICommandCenter: React.FC = () => {
  return (
    <Card className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-500/30">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-3">
          <div className="relative">
            <Brain className="h-8 w-8 text-purple-400" />
            <Sparkles className="h-4 w-4 text-yellow-400 absolute -top-1 -right-1 animate-pulse" />
          </div>
          VendorMind AI Dispatch System
        </CardTitle>
        <p className="text-purple-200">AI-powered vendor selection and optimization</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <Zap className="h-6 w-6 text-yellow-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-yellow-400">97.5%</div>
            <div className="text-sm text-gray-300">AI Accuracy</div>
          </div>
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <Target className="h-6 w-6 text-green-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-400">2.3s</div>
            <div className="text-sm text-gray-300">Avg Response</div>
          </div>
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <TrendingUp className="h-6 w-6 text-blue-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-400">+34%</div>
            <div className="text-sm text-gray-300">Efficiency Gain</div>
          </div>
          <div className="text-center p-4 bg-gray-800/50 rounded-lg">
            <Users className="h-6 w-6 text-purple-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-400">98.2%</div>
            <div className="text-sm text-gray-300">Satisfaction</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AICommandCenter;
