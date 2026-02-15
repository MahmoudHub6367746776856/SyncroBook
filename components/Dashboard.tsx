
import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Appointment, DashboardStats, Service } from '../types';
import { DollarSign, Calendar as CalendarIcon, Users, TrendingUp, CheckCircle, Clock, Search, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

// Cast motion.div to any to bypass strict property check errors
const MotionDiv = motion.div as any;

interface DashboardProps {
  onNotify: (msg: string, type?: 'success' | 'info') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNotify }) => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const [statsData, aptData, servicesData] = await Promise.all([
        api.getDashboardStats(),
        api.getAppointments(),
        api.getServices()
      ]);
      setStats(statsData);
      setAppointments(aptData);
      setServices(servicesData);
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleExport = () => {
    setIsExporting(true);
    onNotify("Preparing CSV export...", "info");
    setTimeout(() => {
      setIsExporting(false);
      onNotify("Export complete! Your download should start shortly.");
    }, 2000);
  };

  const handleUpgrade = () => {
    onNotify("Request received. Our sales team will contact you regarding SyncroBook Pro.", "info");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Revenue', value: `$${stats?.totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Appointments', value: stats?.appointmentCount, icon: CalendarIcon, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Customer Satisfaction', value: `${stats?.customerSatisfaction}%`, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Growth', value: `+${stats?.growthRate}%`, icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500">Welcome back. Here's what's happening today.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search appointments..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none w-full md:w-64"
            />
          </div>
          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            {isExporting ? <Loader2 size={18} className="animate-spin" /> : null}
            Export Data
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => (
          <MotionDiv
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-emerald-600 font-medium">
              <TrendingUp size={12} className="mr-1" />
              12% from last month
            </div>
          </MotionDiv>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Upcoming Appointments</h2>
              <button className="text-sm font-semibold text-indigo-600 hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50">
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Service</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Date & Time</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {appointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-slate-50/30 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs">
                            {apt.customerName.charAt(0)}
                          </div>
                          <div>
                            <div className="text-sm font-bold text-slate-900">{apt.customerName}</div>
                            <div className="text-xs text-slate-500">{apt.customerEmail}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-600">
                          {services.find(s => s.id === apt.serviceId)?.name || 'Consultation'}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-slate-900">{new Date(apt.date).toLocaleDateString()}</div>
                        <div className="text-xs text-slate-500">{apt.time}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                          apt.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700' :
                          apt.status === 'pending' ? 'bg-amber-50 text-amber-700' :
                          'bg-slate-50 text-slate-700'
                        }`}>
                          {apt.status === 'confirmed' ? <CheckCircle size={12}/> : <Clock size={12}/>}
                          {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-3xl text-white shadow-xl">
            <h2 className="text-xl font-bold mb-4">SyncroBook Pro</h2>
            <p className="opacity-80 text-sm mb-6">You're currently using the Basic Plan. Upgrade to unlock advanced scheduling features and SMS notifications.</p>
            <button 
              onClick={handleUpgrade}
              className="w-full py-3 bg-white text-indigo-700 rounded-xl font-bold hover:bg-slate-100 transition-all active:scale-95"
            >
              Upgrade Now
            </button>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4 text-center">Revenue Goal</h2>
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <div>
                  <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-indigo-600 bg-indigo-200">
                    Monthly Progress
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold inline-block text-indigo-600">
                    70%
                  </span>
                </div>
              </div>
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-indigo-100">
                <div style={{ width: "70%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-600 transition-all duration-500"></div>
              </div>
              <p className="text-xs text-center text-slate-500">$17,500 of $25,000 target reached</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
