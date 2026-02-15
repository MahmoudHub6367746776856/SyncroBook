
import { Service, Appointment } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'General Consultation',
    price: 50,
    duration: 30,
    description: 'A comprehensive check-up and discussion of your needs.',
    category: 'Medical'
  },
  {
    id: '2',
    name: 'Specialist Review',
    price: 120,
    duration: 45,
    description: 'In-depth analysis by a senior specialist in the field.',
    category: 'Medical'
  },
  {
    id: '3',
    name: 'Diagnostic Scan',
    price: 200,
    duration: 60,
    description: 'High-resolution imaging and detailed reporting.',
    category: 'Diagnostic'
  },
  {
    id: '4',
    name: 'Follow-up Session',
    price: 35,
    duration: 15,
    description: 'Brief progress check for existing patients.',
    category: 'Medical'
  },
  {
    id: '5',
    name: 'Dietary Planning',
    price: 75,
    duration: 30,
    description: 'Personalized nutrition strategy and meal planning.',
    category: 'Wellness'
  },
  {
    id: '6',
    name: 'Mental Health Check',
    price: 90,
    duration: 50,
    description: 'Supportive counseling and wellness assessment.',
    category: 'Wellness'
  }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt1',
    serviceId: '1',
    date: new Date().toISOString(),
    time: '09:00',
    customerName: 'Sarah Jenkins',
    customerEmail: 'sarah.j@example.com',
    customerPhone: '555-0101',
    status: 'confirmed',
    totalPrice: 50
  },
  {
    id: 'apt2',
    serviceId: '2',
    date: new Date().toISOString(),
    time: '11:30',
    customerName: 'Michael Chen',
    customerEmail: 'mchen@example.com',
    customerPhone: '555-0202',
    status: 'confirmed',
    totalPrice: 120
  },
  {
    id: 'apt3',
    serviceId: '3',
    date: new Date().toISOString(),
    time: '14:00',
    customerName: 'Emily Rodriguez',
    customerEmail: 'emily.r@example.com',
    customerPhone: '555-0303',
    status: 'pending',
    totalPrice: 200
  }
];
