import React, { useRef, useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  PenTool, 
  RotateCcw, 
  CheckCircle, 
  User,
  Calendar,
  FileText,
  Shield
} from 'lucide-react';
import { toast } from 'sonner';
import { useFieldOperations } from '@/hooks/useFieldOperations';

interface DigitalSignatureCaptureProps {
  jobId: string;
  customerName?: string;
  onSignatureCapture?: (signatureData: string) => void;
}

const DigitalSignatureCapture: React.FC<DigitalSignatureCaptureProps> = ({
  jobId,
  customerName,
  onSignatureCapture
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({
    name: customerName || '',
    email: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [isSigning, setIsSigning] = useState(false);
  
  const { submitDigitalSignature, loading } = useFieldOperations(jobId);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(2, 2);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
    }
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    setIsSigning(true);
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;
      
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;
      
      ctx.lineTo(x, y);
      ctx.stroke();
      setHasSignature(true);
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setHasSignature(false);
      setIsSigning(false);
    }
  };

  const captureSignature = async () => {
    if (!hasSignature) {
      toast.error('Please provide a signature first');
      return;
    }

    if (!customerInfo.name.trim()) {
      toast.error('Please enter customer name');
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      const signatureData = canvas.toDataURL('image/png');
      
      const fullSignatureData = {
        signature: signatureData,
        customerInfo,
        timestamp: new Date().toISOString(),
        jobId
      };

      await submitDigitalSignature(JSON.stringify(fullSignatureData));
      onSignatureCapture?.(signatureData);
      
      toast.success('Digital signature captured and job completed successfully');
    } catch (error) {
      console.error('Signature capture error:', error);
      toast.error('Failed to save signature');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <PenTool className="h-5 w-5" />
            Digital Signature Capture
          </CardTitle>
          <p className="text-white/60">
            Capture customer signature to complete the job
          </p>
        </CardHeader>
      </Card>

      {/* Customer Information */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white text-lg flex items-center gap-2">
            <User className="h-5 w-5" />
            Customer Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-white/80 text-sm mb-2 block">Customer Name *</label>
              <Input
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter customer name"
                className="bg-white/10 border-white/20 text-white placeholder-white/60"
              />
            </div>
            <div>
              <label className="text-white/80 text-sm mb-2 block">Email (Optional)</label>
              <Input
                type="email"
                value={customerInfo.email}
                onChange={(e) => setCustomerInfo(prev => ({ ...prev, email: e.target.value }))}
                placeholder="customer@email.com"
                className="bg-white/10 border-white/20 text-white placeholder-white/60"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-white/80">
            <Calendar className="h-4 w-4" />
            <span className="text-sm">Signature Date: {new Date().toLocaleDateString()}</span>
          </div>
        </CardContent>
      </Card>

      {/* Signature Pad */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-white text-lg">Signature Pad</CardTitle>
            <div className="flex items-center gap-2">
              {isSigning && (
                <Badge variant="outline" className="border-green-400 text-green-400">
                  <PenTool className="h-3 w-3 mr-1" />
                  Signing in Progress
                </Badge>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={clearSignature}
                className="border-white/20 text-white hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="bg-white rounded-lg p-4">
            <canvas
              ref={canvasRef}
              className="w-full h-48 border-2 border-dashed border-gray-300 rounded cursor-crosshair touch-none"
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
            />
            <div className="text-center mt-3">
              <p className="text-gray-600 text-sm">
                {hasSignature ? 
                  'Signature captured. You can sign again to modify or click "Clear" to start over.' :
                  'Please sign above using your mouse, finger, or stylus'
                }
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Signature Agreement */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-blue-400 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-white font-medium mb-2">Digital Signature Agreement</h4>
                <div className="text-white/80 text-sm space-y-1">
                  <p>• By signing above, the customer acknowledges completion of the requested service</p>
                  <p>• This digital signature has the same legal validity as a handwritten signature</p>
                  <p>• A copy of this signature and work completion record will be provided</p>
                  <p>• The signature is securely encrypted and stored for compliance purposes</p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/20 pt-4">
              <Button
                onClick={captureSignature}
                disabled={!hasSignature || !customerInfo.name.trim() || loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3"
                size="lg"
              >
                <CheckCircle className="h-5 w-5 mr-2" />
                {loading ? 'Processing...' : 'Complete Job with Digital Signature'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Legal Notice */}
      <Card className="bg-blue-600/10 border-blue-400/30">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <FileText className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
            <div className="text-blue-200 text-sm">
              <p className="font-medium mb-1">Legal Notice</p>
              <p>
                This digital signature service complies with the Electronic Signatures in Global and National Commerce (ESIGN) Act and the Uniform Electronic Transactions Act (UETA). The captured signature is legally binding and will be used for service completion verification.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DigitalSignatureCapture;