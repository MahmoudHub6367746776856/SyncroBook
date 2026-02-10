
export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number; // in minutes
  description: string;
  category: string;
}

export interface Appointment {
  id: string;
  serviceId: string;
  date: string; // ISO string
  time: string; // 24h format HH:mm
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  totalPrice: number;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export type BookingStep = 'service' | 'calendar' | 'details' | 'success';

export interface DashboardStats {
  totalRevenue: number;
  appointmentCount: number;
  customerSatisfaction: number;
  growthRate: number;
}
