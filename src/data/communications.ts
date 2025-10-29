import { Communication } from '@/types';

export const communications: Communication[] = [
  {
    id: 'comm-1',
    type: 'maintenance_notice',
    propertyId: 'prop-1',
    senderId: 'user-2',
    recipientIds: ['user-5', 'user-6'],
    title: 'Scheduled HVAC Maintenance - Building A',
    content: 'We will be performing routine HVAC maintenance on Building A this Thursday from 9 AM to 3 PM. Please ensure access to mechanical rooms.',
    priority: 'medium',
    channels: ['email', 'portal'],
    scheduledFor: '2024-01-25T09:00:00Z',
    readBy: {},
    responses: [],
    attachments: [],
    createdAt: '2024-01-22T10:00:00Z',
  },
  {
    id: 'comm-2',
    type: 'emergency_alert',
    propertyId: 'prop-2',
    senderId: 'user-1',
    recipientIds: ['user-2', 'user-3', 'user-4'],
    title: 'Emergency: Water Main Break',
    content: 'Emergency water main break detected in parking lot. Water service will be temporarily interrupted. Emergency crews are responding.',
    priority: 'urgent',
    channels: ['email', 'sms', 'push', 'portal'],
    sentAt: '2024-01-20T14:30:00Z',
    readBy: {
      'user-2': '2024-01-20T14:35:00Z',
      'user-3': '2024-01-20T14:40:00Z'
    },
    responses: [
      {
        id: 'resp-1',
        userId: 'user-2',
        content: 'Understood. I will coordinate with the restoration vendor.',
        createdAt: '2024-01-20T14:45:00Z'
      }
    ],
    attachments: [],
    createdAt: '2024-01-20T14:30:00Z',
  },
  {
    id: 'comm-3',
    type: 'vendor_update',
    propertyId: 'prop-1',
    senderId: 'user-3',
    recipientIds: ['user-2'],
    title: 'Fire Suppression System Inspection Complete',
    content: 'Annual fire suppression system inspection completed successfully. All systems operational. Report attached.',
    priority: 'low',
    channels: ['email', 'portal'],
    sentAt: '2024-01-18T16:00:00Z',
    readBy: {
      'user-2': '2024-01-18T17:00:00Z'
    },
    responses: [],
    attachments: ['doc-fire-inspection-2024.pdf'],
    createdAt: '2024-01-18T16:00:00Z',
  },
  {
    id: 'comm-4',
    type: 'announcement',
    propertyId: 'prop-3',
    senderId: 'user-2',
    recipientIds: ['user-5', 'user-6', 'user-7'],
    title: 'New Vendor Performance Tracking System',
    content: 'We are implementing a new vendor performance tracking system to improve service quality and response times.',
    priority: 'medium',
    channels: ['email', 'portal'],
    scheduledFor: '2024-01-26T08:00:00Z',
    readBy: {},
    responses: [],
    attachments: [],
    createdAt: '2024-01-23T11:00:00Z',
  },
  {
    id: 'comm-5',
    type: 'insurance_update',
    propertyId: 'prop-2',
    senderId: 'user-1',
    recipientIds: ['user-2', 'user-8'],
    title: 'Insurance Claim Update - Water Damage',
    content: 'Insurance adjuster has completed initial assessment. Claim approved for emergency mitigation. Restoration can begin immediately.',
    priority: 'high',
    channels: ['email', 'sms', 'portal'],
    sentAt: '2024-01-21T10:30:00Z',
    readBy: {
      'user-2': '2024-01-21T10:35:00Z'
    },
    responses: [
      {
        id: 'resp-2',
        userId: 'user-2',
        content: 'Great news! I will contact the restoration vendor to begin work.',
        createdAt: '2024-01-21T10:40:00Z'
      }
    ],
    attachments: ['claim-approval-letter.pdf'],
    createdAt: '2024-01-21T10:30:00Z',
  }
];