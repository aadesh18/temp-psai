
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  Brain, 
  Upload, 
  Search, 
  FileText, 
  Video, 
  Mic, 
  Settings, 
  Zap,
  TrendingUp,
  BookOpen,
  Shield,
  Users,
  Clock,
  Star,
  Filter,
  Grid,
  List,
  Eye
} from 'lucide-react';
import DocumentUploadZone from '@/components/documents/DocumentUploadZone';
import KnowledgeBase from '@/components/documents/KnowledgeBase';
import DocumentSearch from '@/components/documents/DocumentSearch';
import EfficiencyAnalytics from '@/components/documents/EfficiencyAnalytics';

const DocumentIntelligenceCenter: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for demonstration
  const stats = [
    { label: 'Total Documents', value: '2,847', icon: FileText, color: 'text-blue-500', change: '+12%' },
    { label: 'AI Classifications', value: '2,634', icon: Brain, color: 'text-purple-500', change: '+8%' },
    { label: 'Knowledge Queries', value: '1,293', icon: Search, color: 'text-green-500', change: '+24%' },
    { label: 'Time Saved', value: '847h', icon: Clock, color: 'text-orange-500', change: '+31%' },
  ];

  const recentActivity = [
    { type: 'upload', document: 'HVAC Maintenance Manual v2.1', time: '2 mins ago', ai: 'Classified as Equipment Manual' },
    { type: 'search', document: 'Filter replacement procedure', time: '5 mins ago', ai: '3 relevant documents found' },
    { type: 'recommendation', document: 'Safety Protocol Update', time: '12 mins ago', ai: 'Suggested for Work Order #2847' },
    { type: 'analysis', document: 'Vendor Contract Analysis', time: '18 mins ago', ai: 'Key terms extracted' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-red-900 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 bg-purple-600 rounded-xl">
            <Brain className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">AI Document Intelligence Center</h1>
            <p className="text-gray-300">Revolutionizing maintenance efficiency through intelligent document management</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className={`text-sm ${stat.color} flex items-center gap-1 mt-1`}>
                      <TrendingUp className="h-3 w-3" />
                      {stat.change} this month
                    </p>
                  </div>
                  <div className={`p-3 rounded-xl bg-gray-700/50`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-gray-800/50 border-gray-700/50 p-1">
          <TabsTrigger value="overview" className="data-[state=active]:bg-purple-600">
            <Eye className="h-4 w-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="upload" className="data-[state=active]:bg-purple-600">
            <Upload className="h-4 w-4 mr-2" />
            Smart Upload
          </TabsTrigger>
          <TabsTrigger value="search" className="data-[state=active]:bg-purple-600">
            <Search className="h-4 w-4 mr-2" />
            AI Search
          </TabsTrigger>
          <TabsTrigger value="knowledge" className="data-[state=active]:bg-purple-600">
            <BookOpen className="h-4 w-4 mr-2" />
            Knowledge Base
          </TabsTrigger>
          <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-600">
            <TrendingUp className="h-4 w-4 mr-2" />
            Analytics
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Zap className="h-5 w-5 text-yellow-500" />
                  Recent AI Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-gray-700/30">
                    <div className="p-2 rounded-lg bg-purple-600/20">
                      <Brain className="h-4 w-4 text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">{activity.document}</p>
                      <p className="text-xs text-gray-400 mb-1">{activity.time}</p>
                      <p className="text-xs text-purple-300 bg-purple-600/10 px-2 py-1 rounded">
                        {activity.ai}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Zap className="h-5 w-5 text-blue-500" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload New Document
                </Button>
                <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-700">
                  <Search className="h-4 w-4 mr-2" />
                  Search Knowledge Base
                </Button>
                <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-700">
                  <Brain className="h-4 w-4 mr-2" />
                  AI Document Analysis
                </Button>
                <Button variant="outline" className="w-full border-gray-600 text-gray-300 hover:bg-gray-700">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Browse Procedures
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Document Categories Overview */}
          <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <FileText className="h-5 w-5 text-green-500" />
                Document Categories
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[
                  { name: 'Equipment Manuals', count: 487, icon: Settings, color: 'bg-blue-600' },
                  { name: 'Safety Protocols', count: 234, icon: Shield, color: 'bg-red-600' },
                  { name: 'Procedures', count: 892, icon: BookOpen, color: 'bg-green-600' },
                  { name: 'Vendor Docs', count: 345, icon: Users, color: 'bg-orange-600' },
                  { name: 'Training Videos', count: 123, icon: Video, color: 'bg-purple-600' },
                  { name: 'Audio Guides', count: 67, icon: Mic, color: 'bg-pink-600' },
                ].map((category, index) => {
                  const Icon = category.icon;
                  return (
                    <div key={index} className="p-4 rounded-lg bg-gray-700/30 text-center">
                      <div className={`p-3 rounded-xl ${category.color} mx-auto w-fit mb-2`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <p className="text-sm font-medium text-white mb-1">{category.name}</p>
                      <p className="text-lg font-bold text-gray-300">{category.count}</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Upload Tab */}
        <TabsContent value="upload">
          <DocumentUploadZone />
        </TabsContent>

        {/* Search Tab */}
        <TabsContent value="search">
          <DocumentSearch />
        </TabsContent>

        {/* Knowledge Base Tab */}
        <TabsContent value="knowledge">
          <KnowledgeBase />
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics">
          <EfficiencyAnalytics />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DocumentIntelligenceCenter;
