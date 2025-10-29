import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Upload, 
  Search,
  Camera,
  Shield,
  Clock,
  Tag,
  Brain,
  Eye,
  Download,
  Share,
  Filter
} from 'lucide-react';

const AIDocumentLocker = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const documentCategories = [
    {
      id: 'policies',
      name: 'Policy Documents',
      icon: Shield,
      count: 45,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'photos',
      name: 'Property Photos',
      icon: Camera,
      count: 128,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'plans',
      name: 'Floor Plans & Maps',
      icon: FileText,
      count: 23,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'maintenance',
      name: 'Maintenance Logs',
      icon: Clock,
      count: 89,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const recentDocuments = [
    {
      id: 1,
      name: 'Property Insurance Policy - 2024',
      category: 'Policy Documents',
      aiTags: ['general-liability', 'property-coverage', 'commercial'],
      uploadDate: '2024-01-15',
      size: '2.3 MB',
      aiConfidence: 98,
      type: 'pdf'
    },
    {
      id: 2,
      name: 'Exterior Building Photos - North Side',
      category: 'Property Photos',
      aiTags: ['exterior', 'building-condition', 'roof', 'siding'],
      uploadDate: '2024-01-14',
      size: '15.7 MB',
      aiConfidence: 95,
      type: 'images'
    },
    {
      id: 3,
      name: 'HVAC Maintenance Record - Q4 2023',
      category: 'Maintenance Logs',
      aiTags: ['hvac', 'preventive-maintenance', 'inspection'],
      uploadDate: '2024-01-13',
      size: '1.8 MB',
      aiConfidence: 92,
      type: 'pdf'
    },
    {
      id: 4,
      name: 'Emergency Evacuation Plan',
      category: 'Floor Plans & Maps',
      aiTags: ['emergency', 'evacuation', 'floor-plan', 'safety'],
      uploadDate: '2024-01-12',
      size: '4.2 MB',
      aiConfidence: 96,
      type: 'pdf'
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'images': return <Camera className="h-4 w-4" />;
      case 'pdf': return <FileText className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 95) return 'text-green-600 bg-green-100';
    if (confidence >= 90) return 'text-blue-600 bg-blue-100';
    if (confidence >= 85) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <FileText className="h-6 w-6 text-green-600" />
            Pre-Loss AI Document Locker
          </h1>
          <p className="text-muted-foreground">Your digital fireproof folder with AI tagging</p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Upload className="h-4 w-4 mr-2" />
          Upload Documents
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {documentCategories.map((category) => {
          const IconComponent = category.icon;
          return (
            <Card key={category.id} className={`${category.bgColor} border-gray-200`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{category.name}</p>
                    <p className="text-2xl font-bold text-gray-800">{category.count}</p>
                  </div>
                  <IconComponent className={`h-8 w-8 ${category.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search & Filter Documents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, tags, or content..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-2 border rounded-md bg-background"
              >
                <option value="all">All Categories</option>
                <option value="policies">Policy Documents</option>
                <option value="photos">Property Photos</option>
                <option value="plans">Floor Plans</option>
                <option value="maintenance">Maintenance Logs</option>
              </select>
              <Button className="bg-gray-800/50 border-blue-500/30 text-blue-300 hover:bg-blue-600/20 hover:border-blue-400/50 border">
                <Filter className="h-4 w-4 mr-2" />
                Advanced Filter
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Document Tabs */}
      <Tabs defaultValue="recent" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="recent">Recent</TabsTrigger>
          <TabsTrigger value="policies">Policies</TabsTrigger>
          <TabsTrigger value="photos">Photos</TabsTrigger>
          <TabsTrigger value="ai-analysis">AI Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="recent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recently Added Documents</CardTitle>
              <p className="text-muted-foreground">
                Documents automatically processed with AI tagging and categorization
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentDocuments.map((doc) => (
                  <div key={doc.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        {getTypeIcon(doc.type)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{doc.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {doc.category}
                          </Badge>
                          <Badge className={`text-xs ${getConfidenceColor(doc.aiConfidence)}`}>
                            AI: {doc.aiConfidence}%
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {doc.aiTags.slice(0, 3).map((tag, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              <Tag className="h-3 w-3 mr-1" />
                              {tag}
                            </Badge>
                          ))}
                          {doc.aiTags.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{doc.aiTags.length - 3} more
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {doc.uploadDate} • {doc.size}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai-analysis" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700 shadow-3d hover:shadow-3d-hover">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Brain className="h-5 w-5 text-purple-400" />
                AI Document Analysis & Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3 text-white">Coverage Analysis</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Policy Coverage Completeness:</span>
                      <span className="font-medium text-green-400">94%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Documentation Gaps:</span>
                      <span className="font-medium text-yellow-400">3 identified</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Risk Exposure Level:</span>
                      <span className="font-medium text-blue-400">Low</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Claim Readiness:</span>
                      <span className="font-medium text-green-400">Excellent</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-3 text-white">AI Recommendations</h4>
                  <div className="space-y-2 text-sm">
                    <div className="p-2 bg-yellow-900/30 rounded border border-yellow-700">
                      <p className="text-yellow-200">Missing: Updated property appraisal</p>
                    </div>
                    <div className="p-2 bg-blue-900/30 rounded border border-blue-700">
                      <p className="text-blue-200">Recommended: Equipment serial number photos</p>
                    </div>
                    <div className="p-2 bg-green-900/30 rounded border border-green-700">
                      <p className="text-green-200">Complete: All emergency plans documented</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Upload Zone */}
      <Card className="border-dashed border-2 border-gray-300">
        <CardContent className="p-8 text-center">
          <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-medium mb-2">Drop files here or click to upload</h3>
          <p className="text-gray-600 mb-4">
            AI will automatically categorize, tag, and timestamp your documents
          </p>
          <div className="flex justify-center gap-2">
            <Button className="bg-green-600 hover:bg-green-700 text-white border border-green-500/50 shadow-md">
              <Camera className="h-4 w-4 mr-2" />
              Take Photos
            </Button>
            <Button className="bg-gray-800/50 border-purple-500/30 text-purple-300 hover:bg-purple-600/20 hover:border-purple-400/50 border">
              <FileText className="h-4 w-4 mr-2" />
              Upload Files
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            Supported formats: PDF, JPG, PNG, DOC, XLS • Max size: 50MB per file
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIDocumentLocker;
