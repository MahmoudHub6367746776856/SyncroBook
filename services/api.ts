
import { Appointment, DashboardStats, Service } from '../types';
import { SERVICES, MOCK_APPOINTMENTS } from '../constants';

class ApiService {
  private appointments: Appointment[] = [...MOCK_APPOINTMENTS];

  async getServices(): Promise<Service[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(SERVICES), 300);
    });
  }

  async getAppointments(): Promise<Appointment[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(this.appointments), 400);
    });
  }

  async createAppointment(appointment: Omit<Appointment, 'id'>): Promise<Appointment> {
    return new Promise((resolve) => {
      const newApt = {
        ...appointment,
        id: Math.random().toString(36).substr(2, 9)
      };
      this.appointments.push(newApt);
      setTimeout(() => resolve(newApt), 800);
    });
  }

  async getDashboardStats(): Promise<DashboardStats> {
    return new Promise((resolve) => {
      const totalRevenue = this.appointments.reduce((acc, apt) => acc + apt.totalPrice, 0) + 12500;
      setTimeout(() => resolve({
        totalRevenue,
        appointmentCount: this.appointments.length + 142,
        customerSatisfaction: 98.4,
        growthRate: 12.5
      }), 500);
    });
  }

  async getAvailableSlots(date: string): Promise<string[]> {
    // Basic mock slots logic
    const slots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00'];
    return new Promise((resolve) => {
      setTimeout(() => resolve(slots), 300);
    });
  }
}

export const api = new ApiService();
