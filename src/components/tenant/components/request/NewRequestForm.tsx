import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Wrench, Camera, Video, Mic, WifiOff } from 'lucide-react';
import { toast } from 'sonner';
import { categories } from '../../utils/requestHelpers';
import { useMediaCapture } from '../../hooks/useMediaCapture';
import { useOfflineRequestSync } from '@/hooks/useOfflineRequestSync';

interface NewRequestFormProps {
  tenantProfile: any;
  propertyId: string;
  unitNumber: string;
  onSubmit: (data: {
    title: string;
    description: string;
    category: string;
    priority: string;
  }) => void;
  onCancel: () => void;
}

const NewRequestForm: React.FC<NewRequestFormProps> = ({ 
  tenantProfile, 
  propertyId, 
  unitNumber, 
  onSubmit, 
  onCancel 
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('medium');

  const { isRecording, handlePhotoCapture, handleVideoRecording, handleVoiceRecording } = useMediaCapture();
  const { isOnline, saveOfflineRequest } = useOfflineRequestSync(tenantProfile);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !description.trim() || !category) {
      toast.error('Please fill in all required fields');
      return;
    }

    // If offline, save locally
    if (!isOnline) {
      const saved = await saveOfflineRequest({
        title: title.trim(),
        description: description.trim(),
        category,
        priority,
        tenant_profile_id: tenantProfile.id,
        property_id: propertyId,
        unit_number: unitNumber
      });

      if (saved) {
        setTitle('');
        setDescription('');
        setCategory('');
        setPriority('medium');
        onCancel();
      }
      return;
    }

    // Show immediate feedback before calling onSubmit
    toast.info('Submitting maintenance request...');

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      category,
      priority
    });

    // Reset form after successful submission
    setTitle('');
    setDescription('');
    setCategory('');
    setPriority('medium');
  };

  return (
    <Card className="bg-card border-border shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Wrench className="h-5 w-5 text-primary" />
          New Maintenance Request
          {!isOnline && (
            <span className="ml-auto flex items-center gap-1 text-xs text-amber-600">
              <WifiOff className="h-3 w-3" />
              Offline Mode
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block text-foreground">Category</label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((cat) => (
                <Button
                  key={cat.id}
                  type="button"
                  variant={category === cat.id ? "default" : "outline"}
                  onClick={() => setCategory(cat.id)}
                  className="h-16 flex-col gap-1"
                >
                  <span className="text-lg">{cat.icon}</span>
                  <span className="text-xs">{cat.name}</span>
                </Button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block text-foreground">Title</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Brief description of the issue"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block text-foreground">Description</label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detailed description of what needs to be fixed..."
              className="min-h-20"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block text-foreground">Priority</label>
            <div className="grid grid-cols-4 gap-2">
              {['low', 'medium', 'high', 'urgent'].map((p) => (
                <Button
                  key={p}
                  type="button"
                  variant={priority === p ? "default" : "outline"}
                  onClick={() => setPriority(p)}
                  className="capitalize"
                  size="sm"
                >
                  {p}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" className="gap-2" type="button" onClick={handlePhotoCapture}>
              <Camera className="h-4 w-4" />
              Add Photo
            </Button>
            <Button variant="outline" className="gap-2" type="button" onClick={handleVideoRecording}>
              <Video className="h-4 w-4" />
              Record Video
            </Button>
            <Button variant="outline" className="gap-2" type="button" onClick={handleVoiceRecording}>
              <Mic className={`h-4 w-4 ${isRecording ? 'text-red-500' : ''}`} />
              {isRecording ? 'Stop Recording' : 'Voice Note'}
            </Button>
          </div>

          <div className="flex gap-2">
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-white font-medium">
              Submit Request
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              className="!text-white !bg-white/10 !border-white/20"
              onClick={onCancel}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default NewRequestForm;