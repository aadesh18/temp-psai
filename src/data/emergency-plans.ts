export const emergencyPlans = [
  {
    id: 'plan-1',
    type: 'fire',
    propertyId: 'prop-1',
    steps: [
      {
        id: 'step-1',
        title: 'Activate Fire Alarm',
        description: 'Activate fire alarm system immediately',
        priority: 'critical',
        responsibility: 'First Person on Scene',
        estimatedTime: '1 minute'
      },
      {
        id: 'step-2',
        title: 'Call Emergency Services',
        description: 'Call 911 and report the fire emergency',
        priority: 'critical',
        responsibility: 'Property Manager',
        estimatedTime: '2 minutes'
      },
      {
        id: 'step-3',
        title: 'Evacuate Building',
        description: 'Evacuate building via nearest exit routes',
        priority: 'high',
        responsibility: 'All Occupants',
        estimatedTime: '5 minutes'
      },
      {
        id: 'step-4',
        title: 'Assembly Point',
        description: 'Meet at designated assembly point in parking lot',
        priority: 'high',
        responsibility: 'Floor Wardens',
        estimatedTime: '3 minutes'
      },
      {
        id: 'step-5',
        title: 'Headcount',
        description: 'Conduct headcount to ensure all occupants are safe',
        priority: 'medium',
        responsibility: 'Property Manager',
        estimatedTime: '5 minutes'
      },
      {
        id: 'step-6',
        title: 'Contact Management',
        description: 'Contact property management and insurance company',
        priority: 'low',
        responsibility: 'Property Manager',
        estimatedTime: '10 minutes'
      }
    ],
    createdBy: 'user-1',
    createdAt: '2023-06-01T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'plan-2',
    type: 'flood',
    propertyId: 'prop-2',
    steps: [
      {
        id: 'step-7',
        title: 'Shut Off Water Supply',
        description: 'Shut off main water supply to prevent further damage',
        priority: 'critical',
        responsibility: 'Maintenance Team',
        estimatedTime: '2 minutes'
      },
      {
        id: 'step-8',
        title: 'Turn Off Electricity',
        description: 'Turn off electricity to affected areas for safety',
        priority: 'critical',
        responsibility: 'Maintenance Team',
        estimatedTime: '3 minutes'
      },
      {
        id: 'step-9',
        title: 'Call Restoration Service',
        description: 'Call emergency restoration service immediately',
        priority: 'high',
        responsibility: 'Property Manager',
        estimatedTime: '5 minutes'
      },
      {
        id: 'step-10',
        title: 'Document Damage',
        description: 'Document damage with photos for insurance claims',
        priority: 'medium',
        responsibility: 'Property Manager',
        estimatedTime: '15 minutes'
      },
      {
        id: 'step-11',
        title: 'Contact Insurance',
        description: 'Contact insurance company to report claim',
        priority: 'medium',
        responsibility: 'Property Manager',
        estimatedTime: '10 minutes'
      },
      {
        id: 'step-12',
        title: 'Begin Water Extraction',
        description: 'Begin water extraction and drying process',
        priority: 'high',
        responsibility: 'Restoration Vendor',
        estimatedTime: '30 minutes'
      }
    ],
    createdBy: 'user-2',
    createdAt: '2023-06-15T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'plan-3',
    type: 'power',
    propertyId: 'prop-3',
    steps: [
      {
        id: 'step-13',
        title: 'Check Electrical Panel',
        description: 'Check main electrical panel for issues',
        priority: 'high',
        responsibility: 'Maintenance Team',
        estimatedTime: '5 minutes'
      },
      {
        id: 'step-14',
        title: 'Contact Utility Company',
        description: 'Contact utility company to report power outage',
        priority: 'high',
        responsibility: 'Property Manager',
        estimatedTime: '5 minutes'
      },
      {
        id: 'step-15',
        title: 'Start Backup Generator',
        description: 'Start backup generator if available for emergency power',
        priority: 'medium',
        responsibility: 'Maintenance Team',
        estimatedTime: '10 minutes'
      },
      {
        id: 'step-16',
        title: 'Notify Tenants',
        description: 'Notify all tenants about power outage and expected restoration',
        priority: 'medium',
        responsibility: 'Property Manager',
        estimatedTime: '15 minutes'
      },
      {
        id: 'step-17',
        title: 'Check Emergency Lighting',
        description: 'Check emergency lighting and exit signs are functioning',
        priority: 'high',
        responsibility: 'Maintenance Team',
        estimatedTime: '10 minutes'
      },
      {
        id: 'step-18',
        title: 'Monitor Systems',
        description: 'Monitor elevators and security systems during outage',
        priority: 'medium',
        responsibility: 'Security Team',
        estimatedTime: 'Ongoing'
      }
    ],
    createdBy: 'user-1',
    createdAt: '2023-07-01T00:00:00Z',
    updatedAt: '2024-01-05T00:00:00Z',
  },
];