import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Languages, 
  Mic, 
  MicOff,
  Volume2,
  VolumeX,
  Copy,
  Download,
  Settings,
  Globe,
  MessageSquare,
  Headphones,
  Type
} from 'lucide-react';
import { toast } from 'sonner';

interface TranslationSession {
  id: string;
  sourceLanguage: string;
  targetLanguage: string;
  originalText: string;
  translatedText: string;
  confidence: number;
  timestamp: string;
  type: 'voice' | 'text';
  jobId?: string;
}

interface SupportedLanguage {
  code: string;
  name: string;
  flag: string;
  voiceSupported: boolean;
  rtlSupported: boolean;
}

const MultiLanguageTranslation: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [sourceLanguage, setSourceLanguage] = useState('en');
  const [targetLanguage, setTargetLanguage] = useState('es');
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [translationMode, setTranslationMode] = useState<'voice' | 'text'>('voice');
  const [confidence, setConfidence] = useState(0);
  const [isAutoDetect, setIsAutoDetect] = useState(true);

  // Supported languages with more comprehensive list
  const supportedLanguages: SupportedLanguage[] = [
    { code: 'en', name: 'English', flag: '🇺🇸', voiceSupported: true, rtlSupported: false },
    { code: 'es', name: 'Español', flag: '🇪🇸', voiceSupported: true, rtlSupported: false },
    { code: 'fr', name: 'Français', flag: '🇫🇷', voiceSupported: true, rtlSupported: false },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪', voiceSupported: true, rtlSupported: false },
    { code: 'it', name: 'Italiano', flag: '🇮🇹', voiceSupported: true, rtlSupported: false },
    { code: 'pt', name: 'Português', flag: '🇵🇹', voiceSupported: true, rtlSupported: false },
    { code: 'ru', name: 'Русский', flag: '🇷🇺', voiceSupported: true, rtlSupported: false },
    { code: 'zh', name: '中文', flag: '🇨🇳', voiceSupported: true, rtlSupported: false },
    { code: 'ja', name: '日本語', flag: '🇯🇵', voiceSupported: true, rtlSupported: false },
    { code: 'ko', name: '한국어', flag: '🇰🇷', voiceSupported: true, rtlSupported: false },
    { code: 'ar', name: 'العربية', flag: '🇸🇦', voiceSupported: true, rtlSupported: true },
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳', voiceSupported: true, rtlSupported: false },
  ];

  // Mock translation sessions
  const [translationHistory, setTranslationHistory] = useState<TranslationSession[]>([
    {
      id: '1',
      sourceLanguage: 'en',
      targetLanguage: 'es',
      originalText: 'The HVAC system needs immediate attention',
      translatedText: 'El sistema de HVAC necesita atención inmediata',
      confidence: 0.95,
      timestamp: new Date(Date.now() - 300000).toISOString(),
      type: 'voice',
      jobId: 'job-123'
    },
    {
      id: '2',
      sourceLanguage: 'es',
      targetLanguage: 'en',
      originalText: 'El agua está goteando debajo del fregadero',
      translatedText: 'Water is dripping under the sink',
      confidence: 0.92,
      timestamp: new Date(Date.now() - 600000).toISOString(),
      type: 'voice',
      jobId: 'job-124'
    }
  ]);

  const [realTimeStats] = useState({
    translationsToday: 15,
    languagesPairs: 8,
    accuracy: 94.5,
    voiceTranslations: 12
  });

  // Mock voice recognition and translation
  const startVoiceTranslation = async () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      toast.error('Speech recognition not supported in this browser');
      return;
    }

    setIsListening(true);
    
    // Simulate voice recognition
    setTimeout(() => {
      const mockInput = "The water heater is not working properly";
      setInputText(mockInput);
      translateText(mockInput);
      setIsListening(false);
    }, 3000);

    toast.success('Listening for speech...');
  };

  const translateText = async (text: string = inputText) => {
    if (!text.trim()) return;

    // Mock translation logic
    const mockTranslations: { [key: string]: { [key: string]: string } } = {
      en: {
        es: 'El calentador de agua no funciona correctamente',
        fr: 'Le chauffe-eau ne fonctionne pas correctement',
        de: 'Der Warmwasserbereiter funktioniert nicht richtig',
        it: 'Lo scaldabagno non funziona correttamente',
        pt: 'O aquecedor de água não está funcionando corretamente'
      },
      es: {
        en: 'The water heater is not working properly',
        fr: 'Le chauffe-eau ne fonctionne pas correctement',
        de: 'Der Warmwasserbereiter funktioniert nicht richtig',
        it: 'Lo scaldabagno non funziona correttamente'
      }
    };

    const translation = mockTranslations[sourceLanguage]?.[targetLanguage] || 
                       'Translation not available for this language pair';
    
    setTranslatedText(translation);
    setConfidence(Math.random() * 0.15 + 0.85); // 85-100% confidence

    // Add to history
    const newSession: TranslationSession = {
      id: Date.now().toString(),
      sourceLanguage,
      targetLanguage,
      originalText: text,
      translatedText: translation,
      confidence: Math.random() * 0.15 + 0.85,
      timestamp: new Date().toISOString(),
      type: translationMode
    };

    setTranslationHistory(prev => [newSession, ...prev]);
    toast.success('Translation completed successfully');
  };

  const speakTranslation = (text: string, lang: string) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.onend = () => setIsSpeaking(false);
      speechSynthesis.speak(utterance);
      toast.success('Speaking translation...');
    } else {
      toast.error('Text-to-speech not supported');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const swapLanguages = () => {
    const temp = sourceLanguage;
    setSourceLanguage(targetLanguage);
    setTargetLanguage(temp);
    
    // Swap texts too
    const tempText = inputText;
    setInputText(translatedText);
    setTranslatedText(tempText);
  };

  const getLanguageFlag = (code: string) => {
    return supportedLanguages.find(lang => lang.code === code)?.flag || '🌐';
  };

  const getLanguageName = (code: string) => {
    return supportedLanguages.find(lang => lang.code === code)?.name || code.toUpperCase();
  };

  return (
    <div className="space-y-6">
      {/* Translation Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Today's Translations</p>
                <p className="text-2xl font-bold text-white">{realTimeStats.translationsToday}</p>
              </div>
              <Languages className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Language Pairs</p>
                <p className="text-2xl font-bold text-white">{realTimeStats.languagesPairs}</p>
              </div>
              <Globe className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Accuracy</p>
                <p className="text-2xl font-bold text-white">{realTimeStats.accuracy}%</p>
              </div>
              <Settings className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">Voice Translations</p>
                <p className="text-2xl font-bold text-white">{realTimeStats.voiceTranslations}</p>
              </div>
              <Mic className="h-8 w-8 text-orange-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Translation Interface */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white flex items-center gap-2">
              <Languages className="h-5 w-5" />
              Real-Time Translation
            </CardTitle>
            
            <div className="flex items-center gap-2">
              <Button
                variant={translationMode === 'voice' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTranslationMode('voice')}
                className={translationMode === 'voice' ? 'bg-blue-600' : 'border-white/20 text-white hover:bg-white/10'}
              >
                <Mic className="h-4 w-4 mr-2" />
                Voice
              </Button>
              <Button
                variant={translationMode === 'text' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTranslationMode('text')}
                className={translationMode === 'text' ? 'bg-blue-600' : 'border-white/20 text-white hover:bg-white/10'}
              >
                <Type className="h-4 w-4 mr-2" />
                Text
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Language Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="space-y-2">
              <label className="text-white/80 text-sm font-medium">From</label>
              <Select value={sourceLanguage} onValueChange={setSourceLanguage}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue>
                    <div className="flex items-center gap-2">
                      <span>{getLanguageFlag(sourceLanguage)}</span>
                      <span>{getLanguageName(sourceLanguage)}</span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="bg-black/90 border-white/20">
                  {supportedLanguages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code} className="text-white hover:bg-white/10">
                      <div className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                        {lang.voiceSupported && (
                          <Badge variant="secondary" className="ml-auto text-xs">
                            Voice
                          </Badge>
                        )}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex justify-center">
              <Button
                variant="outline"
                size="sm"
                onClick={swapLanguages}
                className="border-white/20 text-white hover:bg-white/10 rounded-full h-10 w-10 p-0"
              >
                ⇄
              </Button>
            </div>

            <div className="space-y-2">
              <label className="text-white/80 text-sm font-medium">To</label>
              <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue>
                    <div className="flex items-center gap-2">
                      <span>{getLanguageFlag(targetLanguage)}</span>
                      <span>{getLanguageName(targetLanguage)}</span>
                    </div>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent className="bg-black/90 border-white/20">
                  {supportedLanguages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code} className="text-white hover:bg-white/10">
                      <div className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                        {lang.voiceSupported && (
                          <Badge variant="secondary" className="ml-auto text-xs">
                            Voice
                          </Badge>
                        )}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Translation Input/Output */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Input Side */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-medium">Original Text</h3>
                {translationMode === 'voice' && (
                  <Button
                    onClick={startVoiceTranslation}
                    disabled={isListening}
                    className={`${isListening ? 'bg-red-600 animate-pulse' : 'bg-blue-600 hover:bg-blue-700'}`}
                    size="sm"
                  >
                    {isListening ? <MicOff className="h-4 w-4 mr-2" /> : <Mic className="h-4 w-4 mr-2" />}
                    {isListening ? 'Listening...' : 'Start Speaking'}
                  </Button>
                )}
              </div>
              
              <Textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={translationMode === 'voice' ? 'Click "Start Speaking" to use voice input...' : 'Type your message here...'}
                className="min-h-32 bg-white/10 border-white/20 text-white placeholder-white/60 resize-none"
              />
              
              {translationMode === 'text' && (
                <Button 
                  onClick={() => translateText()}
                  disabled={!inputText.trim()}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  <Languages className="h-4 w-4 mr-2" />
                  Translate
                </Button>
              )}
            </div>

            {/* Output Side */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-medium">Translation</h3>
                {translatedText && (
                  <div className="flex items-center gap-2">
                    {confidence > 0 && (
                      <Badge 
                        variant="outline" 
                        className={`text-xs border-white/20 ${
                          confidence > 0.9 ? 'text-green-400 border-green-400' :
                          confidence > 0.8 ? 'text-yellow-400 border-yellow-400' :
                          'text-red-400 border-red-400'
                        }`}
                      >
                        {Math.round(confidence * 100)}% confidence
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => speakTranslation(translatedText, targetLanguage)}
                      disabled={isSpeaking}
                      className="h-8 w-8 p-0 text-white/60 hover:text-white hover:bg-white/10"
                    >
                      {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(translatedText)}
                      className="h-8 w-8 p-0 text-white/60 hover:text-white hover:bg-white/10"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
              
              <Textarea
                value={translatedText}
                readOnly
                placeholder="Translation will appear here..."
                className="min-h-32 bg-white/5 border-white/10 text-white placeholder-white/60 resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Translation History */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Translation History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {translationHistory.length === 0 ? (
              <div className="text-center py-8">
                <Languages className="h-12 w-12 text-white/40 mx-auto mb-4" />
                <p className="text-white/60">No translations yet</p>
              </div>
            ) : (
              translationHistory.map((session) => (
                <div
                  key={session.id}
                  className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="border-white/20 text-white">
                        {getLanguageFlag(session.sourceLanguage)} → {getLanguageFlag(session.targetLanguage)}
                      </Badge>
                      <Badge variant={session.type === 'voice' ? 'default' : 'secondary'} className="text-xs">
                        {session.type === 'voice' ? '🎤 Voice' : '✏️ Text'}
                      </Badge>
                      <span className="text-white/60 text-xs">
                        {new Date(session.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant="outline" 
                        className={`text-xs border-white/20 ${
                          session.confidence > 0.9 ? 'text-green-400 border-green-400' :
                          session.confidence > 0.8 ? 'text-yellow-400 border-yellow-400' :
                          'text-red-400 border-red-400'
                        }`}
                      >
                        {Math.round(session.confidence * 100)}%
                      </Badge>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(session.translatedText)}
                        className="h-8 w-8 p-0 text-white/60 hover:text-white hover:bg-white/10"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-white/80 text-sm font-medium mb-1">Original:</p>
                      <p className="text-white text-sm">{session.originalText}</p>
                    </div>
                    <div>
                      <p className="text-white/80 text-sm font-medium mb-1">Translation:</p>
                      <p className="text-white text-sm">{session.translatedText}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MultiLanguageTranslation;