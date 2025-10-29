import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  Settings, 
  Languages,
  Headphones,
  Activity
} from 'lucide-react';

const VoiceCommandInterface: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [lastCommand, setLastCommand] = useState('');
  const [commandHistory, setCommandHistory] = useState([
    { command: 'Start work order 12345', response: 'Work order 12345 started', timestamp: '10:32 AM' },
    { command: 'Take photo of HVAC unit', response: 'Photo captured and categorized', timestamp: '10:28 AM' },
    { command: 'Add note: Filter needs replacement', response: 'Note added to work order', timestamp: '10:25 AM' }
  ]);

  const voiceCommands = [
    { category: 'Work Orders', commands: ['Start work order', 'Complete work order', 'Add note', 'Set priority'] },
    { category: 'Documentation', commands: ['Take photo', 'Record voice note', 'Get signature', 'Generate report'] },
    { category: 'Navigation', commands: ['Navigate to job', 'Show directions', 'Find nearest store', 'Call customer'] },
    { category: 'Inventory', commands: ['Check part availability', 'Order parts', 'Update inventory', 'Scan barcode'] },
    { category: 'Safety', commands: ['Emergency alert', 'Safety checklist', 'Report hazard', 'Call supervisor'] }
  ];

  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Simulate voice recognition
      setTimeout(() => {
        const sampleCommands = [
          'Navigate to next job site',
          'Add note: Replaced faulty capacitor',
          'Take before photo',
          'Complete current work order'
        ];
        const randomCommand = sampleCommands[Math.floor(Math.random() * sampleCommands.length)];
        setLastCommand(randomCommand);
        setIsListening(false);
        
        // Add to history
        const response = 'Command executed successfully';
        const newEntry = {
          command: randomCommand,
          response,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setCommandHistory(prev => [newEntry, ...prev.slice(0, 4)]);
      }, 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Voice Interface Header */}
      <div className="text-center space-y-2">
        <h3 className="text-white text-lg font-semibold flex items-center justify-center gap-2">
          <Mic className="h-5 w-5" />
          Voice-First Operations
        </h3>
        <p className="text-white/70">Hands-free control with advanced speech recognition</p>
      </div>

      {/* Voice Control Center */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <div className="text-center space-y-6">
            {/* Voice Activation Button */}
            <div className="relative">
              <Button
                onClick={toggleListening}
                className={`w-32 h-32 rounded-full ${
                  isListening 
                    ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
                    : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {isListening ? (
                  <MicOff className="h-12 w-12" />
                ) : (
                  <Mic className="h-12 w-12" />
                )}
              </Button>
              
              {isListening && (
                <div className="absolute inset-0 rounded-full border-4 border-red-400 animate-ping"></div>
              )}
            </div>

            {/* Status */}
            <div className="space-y-2">
              <Badge 
                variant="outline" 
                className={isListening ? 'border-red-400 text-red-400' : 'border-green-400 text-green-400'}
              >
                {isListening ? 'Listening...' : 'Ready to listen'}
              </Badge>
              <p className="text-white/70 text-sm">
                {isListening ? 'Speak your command clearly' : 'Tap the microphone to start'}
              </p>
            </div>

            {/* Last Command */}
            {lastCommand && (
              <div className="p-3 bg-blue-600/20 rounded-lg">
                <div className="text-blue-200 text-sm">Last Command:</div>
                <div className="text-white font-medium">"{lastCommand}"</div>
              </div>
            )}

            {/* Voice Settings */}
            <div className="flex justify-center gap-3">
              <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                <Languages className="h-4 w-4 mr-2" />
                Language
              </Button>
              <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                <Volume2 className="h-4 w-4 mr-2" />
                Audio
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Command History */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Recent Commands
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {commandHistory.map((entry, index) => (
            <div key={index} className="p-3 bg-white/5 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <span className="text-white font-medium">"{entry.command}"</span>
                <span className="text-white/60 text-sm">{entry.timestamp}</span>
              </div>
              <div className="text-green-300 text-sm">{entry.response}</div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Available Commands */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Headphones className="h-5 w-5" />
            Voice Commands
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {voiceCommands.map((category, index) => (
            <div key={index}>
              <h4 className="text-white font-medium mb-2">{category.category}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {category.commands.map((command, cmdIndex) => (
                  <div key={cmdIndex} className="flex items-center gap-2 p-2 bg-white/5 rounded text-sm">
                    <Mic className="h-3 w-3 text-blue-400" />
                    <span className="text-white/70">"{command}"</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Voice Analytics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">97%</div>
            <div className="text-white/60 text-sm">Accuracy</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">1,284</div>
            <div className="text-white/60 text-sm">Commands Today</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">15+</div>
            <div className="text-white/60 text-sm">Languages</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">0.8s</div>
            <div className="text-white/60 text-sm">Response Time</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VoiceCommandInterface;