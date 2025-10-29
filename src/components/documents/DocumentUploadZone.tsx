
import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Upload, 
  FileText, 
  Image, 
  Video, 
  Mic, 
  Brain, 
  CheckCircle, 
  AlertCircle,
  Zap,
  Tag,
  Search,
  Loader2
} from 'lucide-react';

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  progress: number;
  status: 'uploading' | 'analyzing' | 'complete' | 'error';
  aiAnalysis?: {
    category: string;
    confidence: number;
    extractedInfo: string[];
    tags: string[];
    relatedDocuments: string[];
  };
}

const DocumentUploadZone: React.FC = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const droppedFiles = Array.from(e.dataTransfer.files);
    processFiles(droppedFiles);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      processFiles(selectedFiles);
    }
  };

  const processFiles = (fileList: File[]) => {
    fileList.forEach((file) => {
      const uploadedFile: UploadedFile = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        type: file.type,
        size: file.size,
        progress: 0,
        status: 'uploading'
      };

      setFiles(prev => [...prev, uploadedFile]);

      // Simulate upload progress
      simulateUpload(uploadedFile.id);
    });
  };

  const simulateUpload = async (fileId: string) => {
    // Simulate upload progress
    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setFiles(prev => prev.map(file => 
        file.id === fileId ? { ...file, progress } : file
      ));
    }

    // Switch to AI analysis
    setFiles(prev => prev.map(file => 
      file.id === fileId ? { ...file, status: 'analyzing' } : file
    ));

    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Complete with AI analysis results
    const mockAnalysis = {
      category: 'Equipment Manual',
      confidence: 94,
      extractedInfo: [
        'HVAC System Maintenance',
        'Model: AC-2000X',
        'Maintenance Schedule: Quarterly',
        'Safety Requirements: Level 2 PPE'
      ],
      tags: ['HVAC', 'Quarterly', 'Safety', 'AC-2000X'],
      relatedDocuments: ['HVAC Safety Protocol', 'AC-2000X Parts List', 'Quarterly Maintenance Schedule']
    };

    setFiles(prev => prev.map(file => 
      file.id === fileId ? { 
        ...file, 
        status: 'complete',
        aiAnalysis: mockAnalysis
      } : file
    ));
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return Image;
    if (type.startsWith('video/')) return Video;
    if (type.startsWith('audio/')) return Mic;
    return FileText;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      {/* Upload Zone */}
      <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="h-5 w-5 text-purple-500" />
            AI-Powered Document Upload
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
              isDragOver 
                ? 'border-purple-500 bg-purple-500/10' 
                : 'border-gray-600 hover:border-purple-500/50'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center gap-4">
              <div className="p-4 rounded-full bg-purple-600/20">
                <Upload className="h-8 w-8 text-purple-400" />
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Drop files here or click to browse
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  Supports PDFs, images, videos, audio files, and documents
                </p>
                
                <input
                  type="file"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                  accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.mp4,.mp3,.wav"
                />
                
                <Button asChild className="bg-purple-600 hover:bg-purple-700">
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Upload className="h-4 w-4 mr-2" />
                    Choose Files
                  </label>
                </Button>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Zap className="h-3 w-3" />
                <span>AI will automatically analyze and categorize your documents</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upload Progress */}
      {files.length > 0 && (
        <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-500" />
              Upload Progress & AI Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {files.map((file) => {
              const FileIcon = getFileIcon(file.type);
              return (
                <div key={file.id} className="p-4 rounded-lg bg-gray-700/30 border border-gray-600/30">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-blue-600/20">
                      <FileIcon className="h-5 w-5 text-blue-400" />
                    </div>
                    
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">{file.name}</p>
                          <p className="text-sm text-gray-400">{formatFileSize(file.size)}</p>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {file.status === 'uploading' && (
                            <Loader2 className="h-4 w-4 text-blue-400 animate-spin" />
                          )}
                          {file.status === 'analyzing' && (
                            <Brain className="h-4 w-4 text-purple-400 animate-pulse" />
                          )}
                          {file.status === 'complete' && (
                            <CheckCircle className="h-4 w-4 text-green-400" />
                          )}
                          {file.status === 'error' && (
                            <AlertCircle className="h-4 w-4 text-red-400" />
                          )}
                        </div>
                      </div>

                      {file.status === 'uploading' && (
                        <div>
                          <Progress value={file.progress} className="h-2" />
                          <p className="text-xs text-gray-400 mt-1">Uploading... {file.progress}%</p>
                        </div>
                      )}

                      {file.status === 'analyzing' && (
                        <div className="flex items-center gap-2 text-sm text-purple-300">
                          <Brain className="h-4 w-4 animate-pulse" />
                          <span>AI is analyzing document content...</span>
                        </div>
                      )}

                      {file.status === 'complete' && file.aiAnalysis && (
                        <div className="space-y-3 p-3 rounded-lg bg-gray-800/50">
                          <div className="flex items-center gap-2">
                            <Badge className="bg-purple-600 text-white">
                              {file.aiAnalysis.category}
                            </Badge>
                            <span className="text-sm text-gray-400">
                              {file.aiAnalysis.confidence}% confidence
                            </span>
                          </div>

                          <div>
                            <h4 className="text-sm font-medium text-white mb-2">Extracted Information:</h4>
                            <ul className="text-sm text-gray-300 space-y-1">
                              {file.aiAnalysis.extractedInfo.map((info, index) => (
                                <li key={index} className="flex items-center gap-2">
                                  <div className="w-1 h-1 bg-green-400 rounded-full" />
                                  {info}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-sm font-medium text-white mb-2">Auto-Generated Tags:</h4>
                            <div className="flex flex-wrap gap-1">
                              {file.aiAnalysis.tags.map((tag, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  <Tag className="h-3 w-3 mr-1" />
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-sm font-medium text-white mb-2">Related Documents:</h4>
                            <div className="space-y-1">
                              {file.aiAnalysis.relatedDocuments.map((doc, index) => (
                                <div key={index} className="flex items-center gap-2 text-sm text-blue-300">
                                  <Search className="h-3 w-3" />
                                  {doc}
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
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

export default DocumentUploadZone;
