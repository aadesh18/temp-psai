
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Brain, 
  FileText, 
  Clock, 
  Star, 
  Filter,
  Zap,
  ArrowRight,
  BookOpen,
  Video,
  Mic,
  Image
} from 'lucide-react';

interface SearchResult {
  id: string;
  title: string;
  type: 'manual' | 'procedure' | 'video' | 'audio' | 'image';
  category: string;
  relevance: number;
  snippet: string;
  tags: string[];
  lastAccessed: string;
  timesSaved: number;
}

const DocumentSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [suggestions] = useState([
    'HVAC filter replacement procedure',
    'Emergency shutdown protocols',
    'Vendor safety requirements',
    'Preventive maintenance schedules',
    'Equipment warranty information',
    'Compliance documentation'
  ]);

  const mockResults: SearchResult[] = [
    {
      id: '1',
      title: 'HVAC System Filter Replacement - Complete Guide',
      type: 'manual',
      category: 'Equipment Manual',
      relevance: 98,
      snippet: 'Step-by-step procedure for replacing HVAC filters including safety protocols, tools required, and quarterly maintenance schedule...',
      tags: ['HVAC', 'Filter', 'Maintenance', 'Quarterly'],
      lastAccessed: '2 days ago',
      timesSaved: 847
    },
    {
      id: '2',
      title: 'Filter Replacement Safety Protocol Video',
      type: 'video',
      category: 'Training Material',
      relevance: 95,
      snippet: 'Visual demonstration of proper safety procedures when replacing industrial HVAC filters, including PPE requirements...',
      tags: ['Safety', 'Video', 'PPE', 'Training'],
      lastAccessed: '1 week ago',
      timesSaved: 234
    },
    {
      id: '3',
      title: 'HVAC Maintenance Schedule Template',
      type: 'procedure',
      category: 'Procedure',
      relevance: 89,
      snippet: 'Comprehensive maintenance schedule template covering all HVAC components including filters, coils, and ventilation systems...',
      tags: ['Schedule', 'Template', 'Preventive'],
      lastAccessed: '3 days ago',
      timesSaved: 156
    }
  ];

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    setIsSearching(true);
    // Simulate AI search
    await new Promise(resolve => setTimeout(resolve, 1500));
    setResults(mockResults);
    setIsSearching(false);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    handleSearch();
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return Video;
      case 'audio': return Mic;
      case 'image': return Image;
      case 'manual': return BookOpen;
      default: return FileText;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-red-600';
      case 'audio': return 'bg-purple-600';
      case 'image': return 'bg-green-600';
      case 'manual': return 'bg-blue-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Search Interface */}
      <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5 text-blue-500" />
            AI-Powered Intelligent Search
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask anything... 'How to replace HVAC filters safely?'"
                className="pl-10 bg-gray-700/50 border-gray-600 text-white placeholder-gray-400"
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <Button 
              onClick={handleSearch}
              disabled={isSearching || !query.trim()}
              className="bg-blue-600 hover:bg-blue-700"
            >
              {isSearching ? (
                <Brain className="h-4 w-4 animate-pulse" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </Button>
            <Button variant="outline" className="border-gray-600 text-gray-300">
              <Filter className="h-4 w-4" />
            </Button>
          </div>

          {/* AI Search Features */}
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Zap className="h-4 w-4 text-yellow-500" />
            <span>AI understands natural language • Searches content, not just titles • Learns from your usage</span>
          </div>

          {/* Search Suggestions */}
          {!results.length && (
            <div>
              <h4 className="text-sm font-medium text-white mb-3">Popular Searches:</h4>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="border-gray-600 text-gray-300 hover:bg-gray-700 text-xs"
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Search Results */}
      {results.length > 0 && (
        <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Search className="h-5 w-5 text-green-500" />
                Search Results ({results.length})
              </div>
              <Badge className="bg-green-600 text-white">
                AI-Ranked by Relevance
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {results.map((result) => {
              const TypeIcon = getTypeIcon(result.type);
              const typeColor = getTypeColor(result.type);
              
              return (
                <div key={result.id} className="p-4 rounded-lg bg-gray-700/30 border border-gray-600/30 hover:border-blue-500/50 transition-all duration-200 cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${typeColor}`}>
                      <TypeIcon className="h-6 w-6 text-white" />
                    </div>
                    
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-white mb-1">{result.title}</h3>
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">
                              {result.category}
                            </Badge>
                            <div className="flex items-center gap-1 text-xs text-green-400">
                              <Star className="h-3 w-3 fill-current" />
                              {result.relevance}% match
                            </div>
                          </div>
                        </div>
                        
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          Open
                          <ArrowRight className="h-3 w-3 ml-1" />
                        </Button>
                      </div>

                      <p className="text-sm text-gray-300 leading-relaxed">
                        {result.snippet}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {result.tags.map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="flex items-center gap-4 text-xs text-gray-400">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {result.lastAccessed}
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            {result.timesSaved} saves
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default DocumentSearch;
