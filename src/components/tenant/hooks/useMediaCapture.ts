import { useState } from 'react';
import { toast } from 'sonner';

export const useMediaCapture = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);

  const handlePhotoCapture = async () => {
    try {
      // Check if we're on mobile/Capacitor
      if (typeof window !== 'undefined' && 'Capacitor' in window) {
        const { Camera, CameraResultType, CameraSource } = await import('@capacitor/camera');
        
        const photo = await Camera.getPhoto({
          quality: 90,
          allowEditing: true,
          resultType: CameraResultType.Uri,
          source: CameraSource.Camera,
        });
        
        if (photo.webPath) {
          toast.success('Photo captured successfully!');
          console.log('Photo path:', photo.webPath);
        }
      } else {
        // Fallback for web - use HTML5 file input
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.multiple = true;
        input.capture = 'environment';
        
        input.onchange = (event) => {
          const files = (event.target as HTMLInputElement).files;
          if (files && files.length > 0) {
            toast.success(`${files.length} photo(s) selected successfully!`);
            Array.from(files).forEach((file, index) => {
              console.log(`Photo ${index + 1}:`, file.name);
            });
          }
        };
        
        input.click();
      }
    } catch (error) {
      console.error('Error capturing photo:', error);
      toast.error('Failed to capture photo');
    }
  };

  const handleVideoRecording = async () => {
    try {
      // Check if we're on mobile/Capacitor
      if (typeof window !== 'undefined' && 'Capacitor' in window) {
        const { Camera, CameraResultType, CameraSource } = await import('@capacitor/camera');
        
        const video = await Camera.getPhoto({
          quality: 90,
          allowEditing: false,
          resultType: CameraResultType.Uri,
          source: CameraSource.Camera,
        });
        
        toast.success('Video recorded successfully!');
      } else {
        // Fallback for web - use HTML5 video recording
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          const stream = await navigator.mediaDevices.getUserMedia({ 
            video: true, 
            audio: true 
          });
          
          const mediaRecorder = new MediaRecorder(stream);
          const chunks: BlobPart[] = [];
          
          mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
              chunks.push(event.data);
            }
          };
          
          mediaRecorder.onstop = () => {
            const blob = new Blob(chunks, { type: 'video/webm' });
            toast.success('Video recorded successfully!');
            stream.getTracks().forEach(track => track.stop());
          };
          
          mediaRecorder.start();
          
          setTimeout(() => {
            if (mediaRecorder.state === 'recording') {
              mediaRecorder.stop();
            }
          }, 30000);
          
          toast.info('Recording started... (30 second limit)');
        } else {
          toast.error('Video recording not supported on this device');
        }
      }
    } catch (error) {
      console.error('Error recording video:', error);
      toast.error('Failed to start video recording');
    }
  };

  const handleVoiceRecording = async () => {
    try {
      if (isRecording) {
        // Stop recording
        if (mediaRecorder && mediaRecorder.state === 'recording') {
          mediaRecorder.stop();
          setIsRecording(false);
          toast.info('Stopping voice recording...');
        }
        return;
      }

      // Start recording
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            sampleRate: 44100,
          }
        });
        
        const recorder = new MediaRecorder(stream, {
          mimeType: 'audio/webm;codecs=opus'
        });
        
        const chunks: BlobPart[] = [];
        
        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            chunks.push(event.data);
          }
        };
        
        recorder.onstop = async () => {
          const blob = new Blob(chunks, { type: 'audio/webm' });
          
          const reader = new FileReader();
          reader.onloadend = () => {
            const base64Audio = reader.result as string;
            console.log('Voice recording completed:', base64Audio.substring(0, 100) + '...');
            toast.success('Voice note recorded successfully!');
          };
          reader.readAsDataURL(blob);
          
          stream.getTracks().forEach(track => track.stop());
          setMediaRecorder(null);
        };
        
        recorder.onerror = (event) => {
          console.error('Recording error:', event);
          toast.error('Error during voice recording');
          setIsRecording(false);
          stream.getTracks().forEach(track => track.stop());
        };
        
        setMediaRecorder(recorder);
        recorder.start();
        setIsRecording(true);
        toast.success('Voice recording started! Click again to stop.');
        
        setTimeout(() => {
          if (recorder.state === 'recording') {
            recorder.stop();
            setIsRecording(false);
          }
        }, 120000);
        
      } else {
        toast.error('Voice recording not supported on this device');
      }
    } catch (error) {
      console.error('Error with voice recording:', error);
      toast.error('Failed to access microphone. Please check permissions.');
      setIsRecording(false);
    }
  };

  return {
    isRecording,
    handlePhotoCapture,
    handleVideoRecording,
    handleVoiceRecording
  };
};