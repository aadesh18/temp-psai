
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  BookOpen, 
  Brain, 
  Users, 
  Shield, 
  Settings, 
  TrendingUp,
  Clock,
  Star,
  Search,
  Filter,
  Grid,
  List,
  ChevronRight,
  FileText,
  Video,
  Mic,
  Image,
  Download,
  Share,
  Bookmark
} from 'lucide-react';

interface KnowledgeItem {
  id: string;
  title: string;
  type: 'manual' | 'procedure' | 'video' | 'audio' | 'checklist';
  category: string;
  description: string;
  lastUpdated: string;
  popularity: number;
  aiScore: number;
  tags: string[];
  author: string;
  downloads: number;
}

const KnowledgeBase: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { id: 'all', name: 'All Categories', count: 2847, icon: BookOpen },
    { id: 'equipment', name: 'Equipment Manuals', count: 487, icon: Settings },
    { id: 'safety', name: 'Safety Protocols', count: 234, icon: Shield },
    { id: 'procedures', name: 'Procedures', count: 892, icon: FileText },
    { id: 'training', name: 'Training Materials', count: 345, icon: Users },
    { id: 'maintenance', name: 'Maintenance Guides', count: 889, icon: TrendingUp },
  ];

  const knowledgeItems: KnowledgeItem[] = [
    {
      id: '1',
      title: 'HVAC System Complete Maintenance Guide',
      type: 'manual',
      category: 'Equipment Manuals',
      description: 'Comprehensive guide covering all aspects of HVAC maintenance, from basic filter changes to complex system diagnostics.',
      lastUpdated: '2 days ago',
      popularity: 98,
      aiScore: 96,
      tags: ['HVAC', 'Maintenance', 'Diagnostics', 'Preventive'],
      author: 'Mike Johnson, Senior Technician',
      downloads: 1247
    },
    {
      id: '2',
      title: 'Emergency Shutdown Procedures',
      type: 'procedure',
      category: 'Safety Protocols',
      description: 'Step-by-step emergency shutdown procedures for all major building systems with safety protocols.',
      lastUpdated: '1 week ago',
      popularity: 95,
      aiScore: 98,
      tags: ['Emergency', 'Safety', 'Shutdown', 'Protocol'],
      author: 'Sarah Chen, Safety Manager',
      downloads: 892
    },
    {
      id: '3',
      title: 'Plumbing Repair Video Series',
      type: 'video',
      category: 'Training Materials',
      description: 'Video series covering common plumbing repairs, from leak fixes to pipe replacement procedures.',
      lastUpdated: '3 days ago',
      popularity: 87,
      aiScore: 91,
      tags: ['Plumbing', 'Repair', 'Video', 'Training'],
      author: 'Tom Wilson, Master Plumber',
      downloads: 567
    },
    {
      id: '4',
      title: 'Electrical Safety Checklist',
      type: 'checklist',
      category: 'Safety Protocols',
      description: 'Comprehensive safety checklist for electrical work including PPE requirements and lockout procedures.',
      lastUpdated: '5 days ago',
      popularity: 92,
      aiScore: 94,
      tags: ['Electrical', 'Safety', 'Checklist', 'PPE'],
      author: 'Lisa Rodriguez, Electrical Supervisor',
      downloads: 734
    },
    {
      id: '5',
      title: 'Preventive Maintenance Audio Guide',
      type: 'audio',
      category: 'Maintenance Guides',
      description: 'Audio walkthrough of preventive maintenance procedures that technicians can listen to while working.',
      lastUpdated: '1 week ago',
      popularity: 79,
      aiScore: 85,
      tags: ['Preventive', 'Audio', 'Walkthrough', 'Hands-free'],
      author: 'Carlos Martinez, Field Supervisor',
      downloads: 456
    },
    {
      id: '6',
      title: 'Equipment Diagnostic Flowchart',
      type: 'manual',
      category: 'Equipment Manuals',
      description: 'Visual flowchart for diagnosing common equipment issues with AI-powered decision trees.',
      lastUpdated: '4 days ago',
      popularity: 88,
      aiScore: 93,
      tags: ['Diagnostics', 'Flowchart', 'AI', 'Troubleshooting'],
      author: 'AI Knowledge System',
      downloads: 623
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'audio': return Mic;
      case 'checklist': return FileText;
      default: return BookOpen;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-red-600';
      case 'audio': return 'bg-purple-600';
      case 'checklist': return 'bg-green-600';
      default: return 'bg-blue-600';
    }
  };

  const filteredItems = knowledgeItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || 
                           item.category.toLowerCase().includes(selectedCategory);
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Knowledge Base Header */}
      <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-500" />
            Maintenance Knowledge Base
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search knowledge base..."
                  className="pl-10 bg-gray-700/50 border-gray-600 text-white placeholder-gray-400"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" className="border-gray-600 text-gray-300">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div className="lg:col-span-1">
          <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white text-lg">Categories</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? 'default' : 'ghost'}
                    className={`w-full justify-start ${
                      selectedCategory === category.id 
                        ? 'bg-purple-600 hover:bg-purple-700' 
                        : 'text-gray-300 hover:bg-gray-700'
                    }`}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    <span className="flex-1 text-left">{category.name}</span>
                    <Badge variant="secondary" className="ml-2">
                      {category.count}
                    </Badge>
                  </Button>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Knowledge Items */}
        <div className="lg:col-span-3">
          <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white flex items-center justify-between">
                <span>Knowledge Items ({filteredItems.length})</span>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Brain className="h-4 w-4" />
                  AI-Optimized
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                {filteredItems.map((item) => {
                  const TypeIcon = getTypeIcon(item.type);
                  const typeColor = getTypeColor(item.type);
                  
                  return (
                    <div key={item.id} className="p-4 rounded-lg bg-gray-700/30 border border-gray-600/30 hover:border-purple-500/50 transition-all duration-200">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${typeColor} flex-shrink-0`}>
                          <TypeIcon className="h-5 w-5 text-white" />
                        </div>
                        
                        <div className="flex-1 space-y-3">
                          <div>
                            <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                            <p className="text-sm text-gray-300 mb-2">{item.description}</p>
                            
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className="text-xs">
                                {item.category}
                              </Badge>
                              <div className="flex items-center gap-1 text-xs text-green-400">
                                <Brain className="h-3 w-3" />
                                AI Score: {item.aiScore}%
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1 mb-3">
                            {item.tags.slice(0, 3).map((tag, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center justify-between text-xs text-gray-400">
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {item.lastUpdated}
                              </div>
                              <div className="flex items-center gap-1">
                                <Download className="h-3 w-3" />
                                {item.downloads}
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-1">
                              <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                                <Bookmark className="h-3 w-3" />
                              </Button>
                              <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                                <Share className="h-3 w-3" />
                              </Button>
                              <Button size="sm" className="bg-purple-600 hover:bg-purple-700 h-6 px-2">
                                <ChevronRight className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>

                          <div className="text-xs text-gray-500">
                            By {item.author}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBase;
