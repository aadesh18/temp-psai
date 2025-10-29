
import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Download, Upload, FileSpreadsheet, AlertCircle, CheckCircle, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface BulkUploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUploadComplete: () => void;
}

interface PropertyPreview {
  id: string;
  name: string;
  address: string;
  type: string;
  units: number;
  status: 'valid' | 'error' | 'warning';
  errors: string[];
  warnings: string[];
}

interface UploadResult {
  total: number;
  successful: number;
  failed: number;
  errors: { row: number; message: string }[];
}

const BulkUploadModal: React.FC<BulkUploadModalProps> = ({
  open,
  onOpenChange,
  onUploadComplete
}) => {
  const [uploadPhase, setUploadPhase] = useState<'upload' | 'preview' | 'processing' | 'complete'>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [properties, setProperties] = useState<PropertyPreview[]>([]);
  const [progress, setProgress] = useState(0);
  const [uploadResult, setUploadResult] = useState<UploadResult | null>(null);
  const { toast } = useToast();

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setFile(file);
    setUploadPhase('processing');
    setProgress(20);

    try {
      // Process file and validate data
      const formData = new FormData();
      formData.append('file', file);

      const { data, error } = await supabase.functions.invoke('process-bulk-upload', {
        body: formData,
      });

      if (error) throw error;

      setProperties(data.properties);
      setProgress(100);
      setUploadPhase('preview');
    } catch (error) {
      console.error('File processing error:', error);
      toast({
        title: 'Upload Error',
        description: 'Failed to process the file. Please check the format and try again.',
        variant: 'destructive',
      });
      setUploadPhase('upload');
      setProgress(0);
    }
  }, [toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
      'text/csv': ['.csv'],
    },
    multiple: false,
  });

  const handleConfirmUpload = async () => {
    const validProperties = properties.filter(p => p.status === 'valid' || p.status === 'warning');
    
    if (validProperties.length === 0) {
      toast({
        title: 'No Valid Properties',
        description: 'Please fix the errors before proceeding.',
        variant: 'destructive',
      });
      return;
    }

    setUploadPhase('processing');
    setProgress(0);

    try {
      const { data, error } = await supabase.functions.invoke('import-properties', {
        body: { properties: validProperties },
      });

      if (error) throw error;

      setUploadResult(data);
      setProgress(100);
      setUploadPhase('complete');
      
      toast({
        title: 'Upload Complete',
        description: `Successfully imported ${data.successful} properties.`,
      });
    } catch (error) {
      console.error('Import error:', error);
      toast({
        title: 'Import Error',
        description: 'Failed to import properties. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const downloadTemplate = () => {
    // Create a sample CSV template
    const csvContent = `name,address,type,units,status
Sample Apartment Complex,123 Main St,residential,50,ready
Office Building,456 Business Ave,commercial,1,ready
Industrial Warehouse,789 Factory Rd,industrial,1,warning`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'property_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const resetModal = () => {
    setUploadPhase('upload');
    setFile(null);
    setProperties([]);
    setProgress(0);
    setUploadResult(null);
  };

  const handleClose = () => {
    if (uploadPhase === 'complete' && uploadResult?.successful) {
      onUploadComplete();
    }
    resetModal();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Bulk Property Upload
          </DialogTitle>
        </DialogHeader>

        {uploadPhase === 'upload' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">
                Upload Excel (.xlsx, .xls) or CSV files to import multiple properties at once.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={downloadTemplate}
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Download Template
              </Button>
            </div>

            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                isDragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'
              }`}
            >
              <input {...getInputProps()} />
              <FileSpreadsheet className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              {isDragActive ? (
                <p>Drop the file here...</p>
              ) : (
                <div>
                  <p className="text-lg font-medium mb-2">Drag & drop your file here</p>
                  <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
                  <Button>Select File</Button>
                </div>
              )}
            </div>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Required columns:</strong> name, address, type, units (optional), status (optional)
                <br />
                <strong>Supported types:</strong> residential, commercial, industrial, mixed
              </AlertDescription>
            </Alert>
          </div>
        )}

        {uploadPhase === 'preview' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium">Preview Import Data</h3>
                <p className="text-sm text-muted-foreground">
                  Review the properties below and fix any errors before importing.
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setUploadPhase('upload')}>
                  Back
                </Button>
                <Button 
                  onClick={handleConfirmUpload}
                  disabled={properties.filter(p => p.status === 'valid' || p.status === 'warning').length === 0}
                >
                  Import {properties.filter(p => p.status === 'valid' || p.status === 'warning').length} Properties
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="text-sm font-medium">Valid</p>
                      <p className="text-2xl font-bold text-green-500">
                        {properties.filter(p => p.status === 'valid').length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-5 w-5 text-yellow-500" />
                    <div>
                      <p className="text-sm font-medium">Warnings</p>
                      <p className="text-2xl font-bold text-yellow-500">
                        {properties.filter(p => p.status === 'warning').length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2">
                    <X className="h-5 w-5 text-red-500" />
                    <div>
                      <p className="text-sm font-medium">Errors</p>
                      <p className="text-2xl font-bold text-red-500">
                        {properties.filter(p => p.status === 'error').length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="max-h-96 overflow-y-auto space-y-2">
              {properties.map((property, index) => (
                <Card key={index} className={`${
                  property.status === 'error' ? 'border-red-200 bg-red-50' :
                  property.status === 'warning' ? 'border-yellow-200 bg-yellow-50' :
                  'border-green-200 bg-green-50'
                }`}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-medium">{property.name}</h4>
                          <Badge variant={
                            property.status === 'error' ? 'destructive' :
                            property.status === 'warning' ? 'secondary' : 'default'
                          }>
                            {property.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{property.address}</p>
                        <p className="text-xs text-muted-foreground">
                          {property.type} • {property.units} units
                        </p>
                      </div>
                    </div>
                    {(property.errors.length > 0 || property.warnings.length > 0) && (
                      <div className="mt-3 space-y-1">
                        {property.errors.map((error, i) => (
                          <p key={i} className="text-xs text-red-600">• {error}</p>
                        ))}
                        {property.warnings.map((warning, i) => (
                          <p key={i} className="text-xs text-yellow-600">• {warning}</p>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {uploadPhase === 'processing' && (
          <div className="space-y-6 py-8 text-center">
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-2">
                {progress < 50 ? 'Processing file...' : 'Importing properties...'}
              </h3>
              <Progress value={progress} className="w-full max-w-md mx-auto" />
            </div>
          </div>
        )}

        {uploadPhase === 'complete' && uploadResult && (
          <div className="space-y-6">
            <div className="text-center">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-medium mb-2">Import Complete!</h3>
              <p className="text-muted-foreground">
                Your properties have been successfully imported.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Total Processed</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">{uploadResult.total}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-green-600">Successful</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-green-600">{uploadResult.successful}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-red-600">Failed</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-red-600">{uploadResult.failed}</p>
                </CardContent>
              </Card>
            </div>

            {uploadResult.errors.length > 0 && (
              <div>
                <h4 className="font-medium mb-2">Import Errors:</h4>
                <div className="max-h-32 overflow-y-auto space-y-1">
                  {uploadResult.errors.map((error, index) => (
                    <p key={index} className="text-sm text-red-600">
                      Row {error.row}: {error.message}
                    </p>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2">
              <Button onClick={handleClose}>Close</Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BulkUploadModal;
