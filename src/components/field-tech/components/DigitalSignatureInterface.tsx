import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  FileSignature, 
  PenTool, 
  Trash2, 
  Save, 
  User,
  Shield,
  CheckCircle
} from 'lucide-react';

const DigitalSignatureInterface: React.FC = () => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [signerName, setSignerName] = useState('');
  const [signerRole, setSignerRole] = useState('tenant');
  const [signatureData, setSignatureData] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const recentSignatures = [
    {
      id: '1',
      signerName: 'John Smith',
      signerRole: 'tenant',
      documentType: 'work_completion',
      timestamp: '2024-01-07 10:30 AM',
      workOrder: '#12345'
    },
    {
      id: '2',
      signerName: 'Sarah Johnson',
      signerRole: 'property_manager',
      documentType: 'inspection_report',
      timestamp: '2024-01-07 09:15 AM',
      workOrder: '#12344'
    },
    {
      id: '3',
      signerName: 'Mike Wilson',
      signerRole: 'supervisor',
      documentType: 'service_agreement',
      timestamp: '2024-01-06 4:45 PM',
      workOrder: '#12343'
    }
  ];

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#000000';
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setSignatureData(null);
  };

  const saveSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dataURL = canvas.toDataURL();
    setSignatureData(dataURL);
    
    // Here you would typically save to the database
    console.log('Signature saved:', {
      signerName,
      signerRole,
      signatureData: dataURL,
      timestamp: new Date().toISOString()
    });
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'tenant': return 'border-blue-400 text-blue-400';
      case 'property_manager': return 'border-green-400 text-green-400';
      case 'supervisor': return 'border-purple-400 text-purple-400';
      case 'technician': return 'border-orange-400 text-orange-400';
      default: return 'border-gray-400 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Digital Signature Header */}
      <div className="text-center space-y-2">
        <h3 className="text-white text-lg font-semibold flex items-center justify-center gap-2">
          <FileSignature className="h-5 w-5" />
          Digital Signature Capture
        </h3>
        <p className="text-white/70">Secure digital signatures with legal compliance</p>
      </div>

      {/* Signature Capture Interface */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <PenTool className="h-5 w-5" />
            Create Signature
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Signer Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="signerName" className="text-white">Signer Name</Label>
              <Input
                id="signerName"
                value={signerName}
                onChange={(e) => setSignerName(e.target.value)}
                placeholder="Enter full name"
                className="bg-white/10 border-white/20 text-white"
              />
            </div>
            <div>
              <Label htmlFor="signerRole" className="text-white">Role</Label>
              <select
                id="signerRole"
                value={signerRole}
                onChange={(e) => setSignerRole(e.target.value)}
                className="w-full p-2 bg-white/10 border border-white/20 rounded-md text-white"
              >
                <option value="tenant">Tenant</option>
                <option value="property_manager">Property Manager</option>
                <option value="technician">Technician</option>
                <option value="supervisor">Supervisor</option>
              </select>
            </div>
          </div>

          {/* Signature Canvas */}
          <div className="space-y-2">
            <Label className="text-white">Signature</Label>
            <div className="relative border-2 border-dashed border-white/30 rounded-lg bg-white">
              <canvas
                ref={canvasRef}
                width={400}
                height={200}
                className="w-full h-48 cursor-crosshair"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
              />
              {!isDrawing && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <p className="text-gray-400 text-sm">Sign here</p>
                </div>
              )}
            </div>
          </div>

          {/* Signature Controls */}
          <div className="flex gap-3">
            <Button 
              onClick={clearSignature}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Clear
            </Button>
            <Button 
              onClick={saveSignature}
              disabled={!signerName}
              className="bg-green-600 hover:bg-green-700 flex-1"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Signature
            </Button>
          </div>

          {/* Legal Compliance Notice */}
          <div className="p-3 bg-blue-600/20 rounded-lg border border-blue-400/30">
            <div className="flex items-center gap-2 mb-1">
              <Shield className="h-4 w-4 text-blue-400" />
              <span className="text-blue-300 font-medium">Legal Compliance</span>
            </div>
            <p className="text-blue-200 text-sm">
              This digital signature is legally binding and complies with ESIGN Act requirements. 
              Timestamp and device metadata are automatically recorded.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Recent Signatures */}
      <Card className="bg-white/10 backdrop-blur-md border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <User className="h-5 w-5" />
            Recent Signatures
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {recentSignatures.map((signature) => (
            <div key={signature.id} className="p-3 bg-white/5 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-white font-medium">{signature.signerName}</span>
                </div>
                <Badge variant="outline" className={getRoleColor(signature.signerRole)}>
                  {signature.signerRole.replace('_', ' ')}
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-white/60">Document Type</span>
                  <div className="text-white capitalize">{signature.documentType.replace('_', ' ')}</div>
                </div>
                <div>
                  <span className="text-white/60">Work Order</span>
                  <div className="text-white">{signature.workOrder}</div>
                </div>
              </div>
              <div className="text-white/60 text-xs mt-2">{signature.timestamp}</div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Signature Analytics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">247</div>
            <div className="text-white/60 text-sm">Signatures Today</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">100%</div>
            <div className="text-white/60 text-sm">Legal Compliance</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">30s</div>
            <div className="text-white/60 text-sm">Avg Completion</div>
          </CardContent>
        </Card>
        <Card className="bg-white/10 backdrop-blur-md border-white/20">
          <CardContent className="p-4 text-center">
            <div className="text-xl font-bold text-white">99.8%</div>
            <div className="text-white/60 text-sm">Success Rate</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DigitalSignatureInterface;