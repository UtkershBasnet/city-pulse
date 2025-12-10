import { EmergencyAlert } from '../types';

export const EMERGENCY_ALERTS: EmergencyAlert[] = [
  {
    id: '1',
    title: 'Heavy Rain Warning',
    description: 'Expect heavy rainfall in the next 6 hours. Stay indoors if possible.',
    severity: 'high',
    timestamp: '2 hours ago'
  },
  {
    id: '2',
    title: 'Traffic Diversion - MG Road',
    description: 'Road maintenance work ongoing. Use alternate routes.',
    severity: 'medium',
    timestamp: '5 hours ago'
  },
  {
    id: '3',
    title: 'Water Supply Maintenance',
    description: 'Scheduled water supply maintenance in sector 4 from 10 AM to 2 PM.',
    severity: 'low',
    timestamp: '1 day ago'
  },
  {
    id: '4',
    title: 'Metro Service Update',
    description: 'Limited metro services on Blue Line due to technical maintenance.',
    severity: 'medium',
    timestamp: '3 hours ago'
  }
];