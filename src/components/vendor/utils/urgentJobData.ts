export const createUrgentJobData = () => ({
  id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  title: 'URGENT: Pipe Leak - Water Damage',
  description: 'Major pipe leak in Unit 4B causing significant water damage to flooring and walls. Water is actively flowing and spreading to adjacent units. Immediate repair required to prevent extensive property damage and potential mold issues.',
  alertType: 'urgent' as const,
  trackingNumber: 'T751816646641', // Use consistent tracking number to match design
  propertyName: 'Sunset Vista Apartments',
  propertyAddress: '1247 Sunset Boulevard, Unit 4B, Los Angeles, CA 90026',
  tenantPhone: '+1-555-0187',
  coordinates: { lat: 34.0522, lng: -118.2437 },
  timeReceived: new Date().toISOString(),
  estimatedDuration: '1-2 hours',
  tenantMedia: {
    photos: [
      '/lovable-uploads/f18b709d-c97b-4a13-aaa3-834e553c03af.png',
      '/lovable-uploads/1c13b11f-ef0d-48a8-a85d-5b9d479bced8.png'
    ],
    videos: [
      { url: '/sample-video.mp4', duration: '0:45', thumbnail: '/video-thumb.jpg' }
    ],
    voiceNotes: [
      { url: '/sample-voice.mp3', duration: '1:23', title: 'Tenant Voice Message' }
    ],
    attachments: [
      { url: '/lease-doc.pdf', name: 'Unit Lease Agreement.pdf', type: 'application/pdf', size: '2.1 MB' }
    ]
  }
});

export const createUrgentJobFromWorkOrder = (job: any) => ({
  id: job.id,
  title: job.title,
  description: job.description,
  alertType: job.priority,
  trackingNumber: job.workOrderNumber || `T${Date.now()}`,
  propertyName: job.propertyName || 'Property',
  propertyAddress: job.propertyAddress || 'Address not available',
  tenantPhone: job.tenantPhone || '+1-555-0000',
  coordinates: job.coordinates,
  timeReceived: new Date().toISOString(),
  estimatedDuration: job.estimatedHours ? `${job.estimatedHours} hours` : '1-2 hours'
});

export const createUrgentJobFromAlert = (alert: any) => ({
  id: alert.maintenance_request_id,
  title: alert.metadata.title,
  description: alert.maintenance_request.description,
  alertType: alert.alert_type,
  trackingNumber: `T751816646641`, // Use consistent tracking number to match design
  propertyName: 'Sunset Vista Apartments',
  propertyAddress: '1247 Sunset Boulevard, Unit 4B, Los Angeles, CA 90026',
  tenantPhone: '+1-555-0187',
  coordinates: alert.maintenance_request.coordinates || { lat: 34.0522, lng: -118.2437 },
  timeReceived: alert.created_at,
  estimatedDuration: '1-2 hours',
  tenantMedia: {
    photos: [
      '/lovable-uploads/f18b709d-c97b-4a13-aaa3-834e553c03af.png',
      '/lovable-uploads/1c13b11f-ef0d-48a8-a85d-5b9d479bced8.png'
    ],
    videos: [
      { url: '/sample-video.mp4', duration: '0:45', thumbnail: '/video-thumb.jpg' }
    ],
    voiceNotes: [
      { url: '/sample-voice.mp3', duration: '1:23', title: 'Tenant Voice Message' }
    ],
    attachments: [
      { url: '/lease-doc.pdf', name: 'Unit Lease Agreement.pdf', type: 'application/pdf', size: '2.1 MB' }
    ]
  }
});

export const createRegularJobFromWorkOrder = (job: any) => ({
  id: job.id,
  title: job.title,
  description: job.description,
  alertType: 'regular' as const,
  trackingNumber: job.workOrderNumber || `WO${Date.now()}`,
  propertyName: job.propertyName || 'Property',
  propertyAddress: job.propertyAddress || 'Address not available',
  tenantPhone: job.tenantPhone || '+1-555-0000',
  coordinates: job.coordinates || { lat: 34.0522, lng: -118.2437 },
  timeReceived: new Date().toISOString(),
  estimatedDuration: job.estimatedHours ? `${job.estimatedHours} hours` : '1-2 hours'
});