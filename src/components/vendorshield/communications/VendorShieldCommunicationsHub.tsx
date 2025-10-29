import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  MessageSquare, 
  Video, 
  Phone, 
  Users, 
  Globe,
  Shield,
  Building2,
  Clock,
  AlertTriangle,
  Camera,
  Mic,
  FileText,
  Search,
  Filter,
  Bell,
  CheckCircle,
  Languages,
  Eye
} from 'lucide-react';
import { useEnhancedCommunications } from '@/hooks/useEnhancedCommunications';
import { toast } from 'sonner';

interface VendorShieldCommunicationsHubProps {
  userProfile: {
    role: string;
    vendorshield_company_id: string;
  };
}

const VendorShieldCommunicationsHub: React.FC<VendorShieldCommunicationsHubProps> = ({ userProfile }) => {
  const [activeTab, setActiveTab] = useState('threads');
  const [searchQuery, setSearchQuery] = useState('');
  const [contextFilter, setContextFilter] = useState<'all' | 'propertyshield' | 'direct_client'>('all');
  const [selectedThread, setSelectedThread] = useState<string | null>(null);
  const [liveVideoSessions, setLiveVideoSessions] = useState<any[]>([]);
  const [translationEnabled, setTranslationEnabled] = useState(false);

  const { 
    threads, 
    loading, 
    createThread, 
    sendMessage, 
    getThreadMessages,
    refreshThreads 
  } = useEnhancedCommunications();

  // Mock data for revolutionary features
  const [adjusterPortalData] = useState({
    activeAdjusters: 3,
    pendingReports: 8,
    completedInspections: 15
  });

  const [realTimeFeatures] = useState({
    videoStreams: 2,
    voiceTranslations: 5,
    emergencyAlerts: 1
  });

  const filteredThreads = threads.filter(thread => {
    const matchesSearch = thread.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         thread.messages?.[0]?.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesContext = contextFilter === 'all' || 
                          (contextFilter === 'propertyshield' && thread.thread_type === 'work_order') ||
                          (contextFilter === 'direct_client' && thread.thread_type === 'general');
    
    return matchesSearch && matchesContext;
  });

  const handleStartVideoCall = (threadId: string) => {
    toast.success('Video call initiated - Feature coming soon!');
    // TODO: Implement video call functionality
  };

  const handleTranslateMessage = (messageId: string, targetLang: string) => {
    toast.success(`Translating to ${targetLang} - Feature coming soon!`);
    // TODO: Implement real-time translation
  };

  const handleAdjusterNotification = (adjusterId: string, message: string) => {
    toast.success('Adjuster notified - Feature coming soon!');
    // TODO: Implement adjuster portal integration
  };

  return (
    <div className="space-y-6">
      {/* Revolutionary Communication Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Communications Command Center</h2>
          <p className="text-white/60">Revolutionary omnichannel communication platform</p>
        </div>
        
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="border-green-400 text-green-400">
            <Video className="h-3 w-3 mr-1" />
            {realTimeFeatures.videoStreams} Live Streams
          </Badge>
          <Badge variant="outline" className="border-blue-400 text-blue-400">
            <Languages className="h-3 w-3 mr-1" />
            {realTimeFeatures.voiceTranslations} Translations
          </Badge>
          <Badge variant="outline" className="border-red-400 text-red-400">
            <AlertTriangle className="h-3 w-3 mr-1" />
            {realTimeFeatures.emergencyAlerts} Emergency
          </Badge>
        </div>
      </div>

      {/* Real-Time Features Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-600/20 rounded-lg">
                  <Video className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <p className="text-white font-medium">Live Video Streams</p>
                  <p className="text-white/60 text-sm">Job sites with active streams</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-green-400">{realTimeFeatures.videoStreams}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600/20 rounded-lg">
                  <Shield className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-white font-medium">Adjuster Portal</p>
                  <p className="text-white/60 text-sm">Active insurance connections</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-blue-400">{adjusterPortalData.activeAdjusters}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-600/20 rounded-lg">
                  <Languages className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-white font-medium">AI Translation</p>
                  <p className="text-white/60 text-sm">Real-time translations today</p>
                </div>
              </div>
              <span className="text-2xl font-bold text-purple-400">{realTimeFeatures.voiceTranslations}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Communication Interface */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Communication Threads
            </CardTitle>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTranslationEnabled(!translationEnabled)}
                className={`border-white/20 text-white ${
                  translationEnabled ? 'bg-purple-600/20 border-purple-400' : 'hover:bg-white/10'
                }`}
              >
                <Languages className="h-4 w-4 mr-2" />
                AI Translate
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-white/20 text-white hover:bg-white/10"
                onClick={() => toast.success('Creating new thread - Feature coming soon!')}
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                New Thread
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4 bg-white/10 backdrop-blur-md border-white/20 mb-6">
              <TabsTrigger value="threads" className="data-[state=active]:bg-white/20">
                <MessageSquare className="h-4 w-4 mr-2" />
                Threads
              </TabsTrigger>
              <TabsTrigger value="video" className="data-[state=active]:bg-white/20">
                <Video className="h-4 w-4 mr-2" />
                Live Streams
              </TabsTrigger>
              <TabsTrigger value="adjuster" className="data-[state=active]:bg-white/20">
                <Shield className="h-4 w-4 mr-2" />
                Adjuster Portal
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-white/20">
                <Eye className="h-4 w-4 mr-2" />
                Analytics
              </TabsTrigger>
            </TabsList>

            <TabsContent value="threads" className="space-y-4">
              {/* Search and Filters */}
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60" />
                  <Input
                    placeholder="Search threads and messages..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-white/10 border-white/20 text-white placeholder-white/60"
                  />
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant={contextFilter === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setContextFilter('all')}
                    className={contextFilter === 'all' ? 'bg-blue-600' : 'border-white/20 text-white hover:bg-white/10'}
                  >
                    All
                  </Button>
                  <Button
                    variant={contextFilter === 'propertyshield' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setContextFilter('propertyshield')}
                    className={contextFilter === 'propertyshield' ? 'bg-blue-600' : 'border-white/20 text-white hover:bg-white/10'}
                  >
                    <Shield className="h-3 w-3 mr-1" />
                    PropertyShield
                  </Button>
                  <Button
                    variant={contextFilter === 'direct_client' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setContextFilter('direct_client')}
                    className={contextFilter === 'direct_client' ? 'bg-red-600' : 'border-white/20 text-white hover:bg-white/10'}
                  >
                    <Building2 className="h-3 w-3 mr-1" />
                    Direct Client
                  </Button>
                </div>
              </div>

              {/* Thread List */}
              <div className="space-y-3">
                {loading ? (
                  <div className="text-center py-8">
                    <div className="text-white/60">Loading threads...</div>
                  </div>
                ) : filteredThreads.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageSquare className="h-12 w-12 text-white/40 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">No Communication Threads</h3>
                    <p className="text-white/60 mb-4">Start your first conversation to see threads here</p>
                  </div>
                ) : (
                  filteredThreads.map((thread) => (
                    <div
                      key={thread.id}
                      className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-all cursor-pointer"
                      onClick={() => setSelectedThread(thread.id)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${
                            thread.thread_type === 'work_order' ? 'bg-blue-600/20' : 'bg-red-600/20'
                          }`}>
                            {thread.thread_type === 'work_order' ? (
                              <Shield className="h-4 w-4 text-blue-400" />
                            ) : (
                              <Building2 className="h-4 w-4 text-red-400" />
                            )}
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">{thread.subject}</h4>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge 
                                variant="outline" 
                                className={`text-xs border-white/20 ${
                                  thread.priority === 'urgent' ? 'text-red-400 border-red-400' :
                                  thread.priority === 'high' ? 'text-orange-400 border-orange-400' :
                                  'text-green-400 border-green-400'
                                }`}
                              >
                                {thread.priority.toUpperCase()}
                              </Badge>
                              <span className="text-white/60 text-xs">
                                {new Date(thread.last_message_at).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {thread.unread_count && thread.unread_count > 0 && (
                            <Badge variant="destructive" className="text-xs">
                              {thread.unread_count}
                            </Badge>
                          )}
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStartVideoCall(thread.id);
                            }}
                            className="h-8 w-8 p-0 text-white/60 hover:text-white hover:bg-white/10"
                          >
                            <Video className="h-4 w-4" />
                          </Button>
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleTranslateMessage(thread.id, 'es');
                            }}
                            className="h-8 w-8 p-0 text-white/60 hover:text-white hover:bg-white/10"
                          >
                            <Languages className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {thread.messages && thread.messages.length > 0 && (
                        <div className="text-white/70 text-sm line-clamp-2">
                          {thread.messages[thread.messages.length - 1].content}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </TabsContent>

            <TabsContent value="video" className="space-y-4">
              <div className="text-center py-12">
                <Video className="h-16 w-16 text-white/40 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Live Video Streaming</h3>
                <p className="text-white/60 mb-6">Real-time video communication from job sites</p>
                <Button className="bg-green-600 hover:bg-green-700">
                  <Camera className="h-4 w-4 mr-2" />
                  Start Live Stream
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="adjuster" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card className="bg-white/5 border-white/10">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-blue-400 mb-2">{adjusterPortalData.activeAdjusters}</div>
                    <div className="text-white/70 text-sm">Active Adjusters</div>
                  </CardContent>
                </Card>
                <Card className="bg-white/5 border-white/10">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-orange-400 mb-2">{adjusterPortalData.pendingReports}</div>
                    <div className="text-white/70 text-sm">Pending Reports</div>
                  </CardContent>
                </Card>
                <Card className="bg-white/5 border-white/10">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-green-400 mb-2">{adjusterPortalData.completedInspections}</div>
                    <div className="text-white/70 text-sm">Completed Inspections</div>
                  </CardContent>
                </Card>
              </div>

              <div className="text-center py-8">
                <Shield className="h-16 w-16 text-white/40 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Insurance Adjuster Portal</h3>
                <p className="text-white/60 mb-6">Direct communication channel with insurance adjusters</p>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Bell className="h-4 w-4 mr-2" />
                  Notify Adjuster
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-4">
              <div className="text-center py-12">
                <Eye className="h-16 w-16 text-white/40 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Communication Analytics</h3>
                <p className="text-white/60 mb-6">Advanced insights and performance metrics</p>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <FileText className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default VendorShieldCommunicationsHub;