
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MessageSquare, 
  Bot, 
  Zap, 
  Users, 
  Bell, 
  BarChart3, 
  Search, 
  Plus,
  Inbox,
  CheckSquare,
  Brain,
  Phone,
  Video,
  MessageCircle,
  Mail,
  Globe,
  Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import MessageList from './MessageList';
import AIAssistant from './AIAssistant';
import SmartFilters from './SmartFilters';
import QuickActions from './QuickActions';
import UnifiedInbox from './omnichannel/UnifiedInbox';
import TaskManager from './omnichannel/TaskManager';
import AIAgentPanel from './omnichannel/AIAgentPanel';
import { CommunicationThread, ThreadMessage, CommunicationTask, AIAgentInteraction } from '@/types/communication';

const CommunicationsHub = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('inbox');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedThread, setSelectedThread] = useState<CommunicationThread | null>(null);
  const [isProcessingAI, setIsProcessingAI] = useState(false);
  
  // Mock data - in real implementation, this would come from Supabase
  const [threads, setThreads] = useState<CommunicationThread[]>([
    {
      id: '1',
      twilioConversationSid: 'CHxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
      participants: [
        {
          id: '1',
          name: 'Sarah Johnson',
          email: 'sarah@example.com',
          phone: '+1234567890',
          role: 'tenant',
          isOnline: true,
          preferences: {
            id: '1',
            userId: '1',
            preferredChannels: ['sms', 'email'],
            preferredLanguage: 'en',
            preferredTimeStart: '09:00',
            preferredTimeEnd: '17:00',
            timezone: 'UTC',
            emergencyContactMethod: 'phone',
            autoTranslate: false,
            aiAssistanceEnabled: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        }
      ],
      messages: [
        {
          id: '1',
          threadId: '1',
          senderId: '1',
          content: 'There is a water leak in my bathroom ceiling, please help urgently!',
          channelType: 'sms',
          attachments: [],
          isRead: false,
          deliveryStatus: 'delivered',
          timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
          aiProcessed: true,
          sentiment: 'urgent'
        }
      ],
      tasks: [
        {
          id: '1',
          communicationId: '1',
          taskType: 'repair',
          title: 'Emergency plumbing repair - bathroom ceiling leak',
          description: 'Urgent water leak reported in bathroom ceiling by tenant Sarah Johnson',
          priority: 'urgent',
          status: 'pending',
          aiGenerated: true,
          aiConfidenceScore: 0.95,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ],
      status: 'active',
      lastActivity: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
      unreadCount: 1,
      priority: 'urgent',
      tags: ['plumbing', 'emergency', 'water-damage'],
      propertyId: 'prop-123'
    }
  ]);
  
  const [tasks, setTasks] = useState<CommunicationTask[]>([
    {
      id: '1',
      communicationId: '1',
      taskType: 'repair',
      title: 'Emergency plumbing repair - bathroom ceiling leak',
      description: 'Urgent water leak reported in bathroom ceiling by tenant Sarah Johnson',
      priority: 'urgent',
      status: 'pending',
      aiGenerated: true,
      aiConfidenceScore: 0.95,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '2',
      communicationId: '2',
      taskType: 'follow_up',
      title: 'Follow up on HVAC repair completion',
      description: 'Check with tenant about HVAC repair satisfaction and any remaining issues',
      priority: 'medium',
      status: 'pending',
      aiGenerated: true,
      aiConfidenceScore: 0.87,
      dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
      updatedAt: new Date(Date.now() - 60 * 60 * 1000).toISOString()
    }
  ]);
  
  const [aiInteractions, setAIInteractions] = useState<AIAgentInteraction[]>([
    {
      id: '1',
      communicationId: '1',
      agentType: 'triage',
      interactionType: 'analysis',
      inputData: { message: 'water leak emergency' },
      outputData: { priority: 'urgent', category: 'plumbing', confidence: 0.95 },
      confidenceScore: 0.95,
      processingTimeMs: 150,
      createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString()
    },
    {
      id: '2',
      communicationId: '1',
      agentType: 'sentiment',
      interactionType: 'analysis',
      inputData: { message: 'urgent help needed' },
      outputData: { sentiment: 'urgent', emotion: 'distressed', escalate: true },
      confidenceScore: 0.92,
      processingTimeMs: 89,
      createdAt: new Date(Date.now() - 8 * 60 * 1000).toISOString()
    }
  ]);

  // Stats calculations
  const unreadCount = threads.reduce((sum, thread) => sum + thread.unreadCount, 0);
  const activeThreadsCount = threads.filter(t => t.status === 'active').length;
  const pendingTasks = tasks.filter(t => t.status === 'pending').length;
  const aiActionsToday = aiInteractions.filter(i => 
    new Date(i.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000)
  ).length;

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        // Simulate new message
        const newMessage: ThreadMessage = {
          id: Math.random().toString(),
          threadId: threads[0]?.id || '1',
          senderId: 'user-123',
          content: 'New urgent maintenance request',
          channelType: 'sms',
          attachments: [],
          isRead: false,
          deliveryStatus: 'delivered',
          timestamp: new Date().toISOString(),
          aiProcessed: false
        };
        
        toast({
          title: "New Message",
          description: "You have a new urgent maintenance request",
        });
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [toast, threads]);

  // Handler functions
  const handleThreadSelect = (thread: CommunicationThread) => {
    setSelectedThread(thread);
  };

  const handleCreateTask = (threadId: string, message: ThreadMessage) => {
    const newTask: CommunicationTask = {
      id: Math.random().toString(),
      communicationId: threadId,
      taskType: 'follow_up',
      title: `Follow up on: ${message.content.slice(0, 50)}...`,
      description: `Task created from message: ${message.content}`,
      priority: 'medium',
      status: 'pending',
      aiGenerated: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setTasks(prev => [...prev, newTask]);
    toast({
      title: "Task Created",
      description: "New task created from message",
    });
  };

  const handleTaskCreate = (task: Partial<CommunicationTask>) => {
    const newTask: CommunicationTask = {
      id: Math.random().toString(),
      communicationId: selectedThread?.id || '',
      ...task,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    } as CommunicationTask;
    
    setTasks(prev => [...prev, newTask]);
    toast({
      title: "Task Created",
      description: "New task has been created successfully",
    });
  };

  const handleTaskUpdate = (taskId: string, updates: Partial<CommunicationTask>) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, ...updates, updatedAt: new Date().toISOString() } : task
    ));
    toast({
      title: "Task Updated",
      description: "Task has been updated successfully",
    });
  };

  const handleTaskDelete = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
    toast({
      title: "Task Deleted",
      description: "Task has been deleted successfully",
    });
  };

  const handleTriggerAgent = async (agentType: string, data: any) => {
    setIsProcessingAI(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const newInteraction: AIAgentInteraction = {
        id: Math.random().toString(),
        agentType: agentType as any,
        interactionType: 'analysis',
        inputData: data,
        outputData: { result: 'processed', confidence: 0.9 },
        confidenceScore: 0.9,
        processingTimeMs: Math.floor(Math.random() * 500) + 100,
        createdAt: new Date().toISOString()
      };
      
      setAIInteractions(prev => [...prev, newInteraction]);
      setIsProcessingAI(false);
      
      toast({
        title: "AI Agent Triggered",
        description: `${agentType} agent has processed the request`,
      });
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-3 flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-primary animate-pulse" />
            Revolutionary Omnichannel Hub
          </h1>
          <p className="text-muted-foreground text-lg">
            AI-powered communication ecosystem where no message is ever lost
          </p>
          <div className="flex items-center gap-4 mt-2">
            <Badge variant="outline" className="border-primary text-primary">
              <Globe className="h-3 w-3 mr-1" />
              Twilio Powered
            </Badge>
            <Badge variant="outline" className="border-green-500 text-green-500">
              <Bot className="h-3 w-3 mr-1" />
              5 AI Agents Active
            </Badge>
            <Badge variant="outline" className="border-blue-500 text-blue-500">
              <MessageCircle className="h-3 w-3 mr-1" />
              Omnichannel Ready
            </Badge>
          </div>
        </div>
        <div className="flex gap-3">
          <Button 
            onClick={() => navigate('/communications/analytics')}
            variant="outline"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Analytics
          </Button>
          <Button 
            onClick={() => navigate('/communications/emergency')}
            className="bg-red-600 hover:bg-red-700"
          >
            <Bell className="h-4 w-4 mr-2" />
            Emergency
          </Button>
        </div>
      </div>

      {/* Revolutionary Stats Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Inbox className="h-5 w-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Unread Messages</p>
                <p className="text-2xl font-bold text-foreground">{unreadCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Active Threads</p>
                <p className="text-2xl font-bold text-foreground">{activeThreadsCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <CheckSquare className="h-5 w-5 text-orange-500" />
              <div>
                <p className="text-sm text-muted-foreground">Pending Tasks</p>
                <p className="text-2xl font-bold text-foreground">{pendingTasks}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">AI Actions Today</p>
                <p className="text-2xl font-bold text-foreground">{aiActionsToday}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">Response Rate</p>
                <p className="text-2xl font-bold text-foreground">98.5%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Omnichannel Tabs */}
      <Card>
        <CardContent className="p-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="border-b border-border px-6 pt-6">
              <TabsList className="grid w-full grid-cols-4 h-12">
                <TabsTrigger value="inbox" className="flex items-center gap-2">
                  <Inbox className="h-4 w-4" />
                  Unified Inbox
                </TabsTrigger>
                <TabsTrigger value="tasks" className="flex items-center gap-2">
                  <CheckSquare className="h-4 w-4" />
                  Task Manager
                </TabsTrigger>
                <TabsTrigger value="ai-agents" className="flex items-center gap-2">
                  <Brain className="h-4 w-4" />
                  AI Agents
                </TabsTrigger>
                <TabsTrigger value="legacy" className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Legacy View
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="p-6">
              <TabsContent value="inbox" className="mt-0">
                <UnifiedInbox
                  threads={threads}
                  selectedThread={selectedThread}
                  onThreadSelect={handleThreadSelect}
                  onCreateTask={handleCreateTask}
                />
              </TabsContent>

              <TabsContent value="tasks" className="mt-0">
                <TaskManager
                  tasks={tasks}
                  onCreateTask={handleTaskCreate}
                  onUpdateTask={handleTaskUpdate}
                  onDeleteTask={handleTaskDelete}
                />
              </TabsContent>

              <TabsContent value="ai-agents" className="mt-0">
                <AIAgentPanel
                  interactions={aiInteractions}
                  onTriggerAgent={handleTriggerAgent}
                  isProcessing={isProcessingAI}
                />
              </TabsContent>

              <TabsContent value="legacy" className="mt-0">
                {/* Legacy Communication View */}
                <div className="space-y-6">
                  {/* Search and Filters */}
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex gap-4 items-center">
                        <div className="relative flex-1">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                          <Input
                            placeholder="AI-powered search: Try 'urgent plumbing' or 'vendor responses'"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                        <SmartFilters selected={selectedFilter} onSelect={setSelectedFilter} />
                        <Button>
                          <Plus className="h-4 w-4 mr-2" />
                          New Message
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Main Content Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Messages List */}
                    <div className="lg:col-span-2">
                      <MessageList searchQuery={searchQuery} filter={selectedFilter} />
                    </div>

                    {/* AI Assistant Sidebar */}
                    <div className="space-y-6">
                      <AIAssistant />
                      <QuickActions />
                    </div>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunicationsHub;
