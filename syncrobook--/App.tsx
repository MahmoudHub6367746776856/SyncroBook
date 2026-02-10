
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Clock, ChevronRight, ArrowLeft, Loader2, Sparkles, X, Info } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingCalendar from './components/BookingCalendar';
import BookingForm, { FormData } from './components/BookingForm';
import Dashboard from './components/Dashboard';
import SmartAssistant from './components/SmartAssistant';
import { Service, BookingStep } from './types';
import { api } from './services/api';

// Cast motion.div to any to bypass strict property check errors
const MotionDiv = motion.div as any;

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'booking' | 'admin'>('home');
  const [step, setStep] = useState<BookingStep>('service');
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingServices, setLoadingServices] = useState(false);
  
  // Toast Notification State
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ message, type });
  };

  useEffect(() => {
    const fetchServices = async () => {
      setLoadingServices(true);
      const data = await api.getServices();
      setServices(data);
      setLoadingServices(false);
    };
    fetchServices();
  }, []);

  useEffect(() => {
    if (selectedDate) {
      const fetchSlots = async () => {
        const slots = await api.getAvailableSlots(selectedDate.toISOString());
        setAvailableSlots(slots);
      };
      fetchSlots();
    }
  }, [selectedDate]);

  const handleBookingStart = () => {
    setView('booking');
    setStep('service');
  };

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setStep('calendar');
  };

  const handleBookingSubmit = async (formData: FormData) => {
    if (!selectedService || !selectedDate || !selectedTime) return;
    
    setIsSubmitting(true);
    await api.createAppointment({
      serviceId: selectedService.id,
      date: selectedDate.toISOString(),
      time: selectedTime,
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      status: 'confirmed',
      totalPrice: selectedService.price
    });
    setIsSubmitting(false);
    setStep('success');
    showToast("Booking confirmed successfully!");
  };

  const resetBooking = () => {
    setSelectedService(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setStep('service');
    setView('home');
  };

  const handleAddToCalendar = () => {
    showToast("Generating .ics calendar file...", "info");
    setTimeout(() => {
      showToast("Event added to your calendar!");
    }, 1500);
  };

  const renderBookingFlow = () => {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            {step !== 'service' && step !== 'success' && (
              <button 
                onClick={() => setStep(step === 'calendar' ? 'service' : 'calendar')}
                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <ArrowLeft size={20} className="text-slate-600" />
              </button>
            )}
            <h1 className="text-3xl font-extrabold text-slate-900">
              {step === 'service' && 'Choose a Service'}
              {step === 'calendar' && 'Select Date & Time'}
              {step === 'details' && 'Your Information'}
              {step === 'success' && 'Booking Confirmed!'}
            </h1>
          </div>
          
          <div className="flex items-center gap-2 mb-8">
            {['service', 'calendar', 'details', 'success'].map((s, idx) => {
              const isActive = step === s;
              const isDone = ['service', 'calendar', 'details', 'success'].indexOf(step) > idx;
              return (
                <React.Fragment key={s}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    isActive ? 'bg-indigo-600 text-white' : isDone ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
                  }`}>
                    {isDone ? <CheckCircle size={14} /> : idx + 1}
                  </div>
                  {idx < 3 && <div className={`h-1 flex-1 rounded-full transition-colors ${isDone ? 'bg-emerald-500' : 'bg-slate-200'}`}></div>}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 'service' && (
            <MotionDiv
              key="service-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid sm:grid-cols-2 gap-6"
            >
              {loadingServices ? (
                <div className="col-span-2 flex justify-center py-20">
                  <Loader2 className="animate-spin text-indigo-600" size={40} />
                </div>
              ) : (
                services.map((service) => (
                  <div
                    key={service.id}
                    onClick={() => handleServiceSelect(service)}
                    className="group bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:border-indigo-600 hover:shadow-xl hover:shadow-indigo-100 transition-all cursor-pointer relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 p-4">
                      <span className="text-sm font-bold text-slate-400 group-hover:text-indigo-200">
                        {service.category}
                      </span>
                    </div>
                    <div className="mb-4 w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <Clock size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{service.name}</h3>
                    <p className="text-slate-500 text-sm mb-6 line-clamp-2">{service.description}</p>
                    <div className="flex items-center justify-between border-t border-slate-50 pt-4">
                      <div className="flex flex-col">
                        <span className="text-2xl font-black text-indigo-600">${service.price}</span>
                        <span className="text-xs text-slate-400 font-medium uppercase tracking-widest">{service.duration} mins</span>
                      </div>
                      <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all transform group-hover:translate-x-1">
                        <ChevronRight size={20} />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </MotionDiv>
          )}

          {step === 'calendar' && (
            <MotionDiv
              key="calendar-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-indigo-600">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="text-sm font-bold text-indigo-900">{selectedService?.name}</div>
                  <div className="text-xs text-indigo-700">{selectedService?.duration} minutes • ${selectedService?.price}</div>
                </div>
              </div>
              
              <BookingCalendar 
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}
                selectedTime={selectedTime}
                onTimeChange={setSelectedTime}
                availableSlots={availableSlots}
              />

              <div className="flex justify-end">
                <button
                  disabled={!selectedDate || !selectedTime}
                  onClick={() => setStep('details')}
                  className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Confirm Selection
                </button>
              </div>
            </MotionDiv>
          )}

          {step === 'details' && (
            <MotionDiv
              key="details-step"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="grid lg:grid-cols-[1fr_300px] gap-8 items-start">
                <BookingForm onSubmit={handleBookingSubmit} isSubmitting={isSubmitting} />
                
                <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Summary</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Service</span>
                      <span className="font-semibold text-slate-900">{selectedService?.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Date</span>
                      <span className="font-semibold text-slate-900">{selectedDate ? selectedDate.toLocaleDateString() : '-'}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Time</span>
                      <span className="font-semibold text-slate-900">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Duration</span>
                      <span className="font-semibold text-slate-900">{selectedService?.duration} min</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-50 flex justify-between items-end">
                    <span className="text-slate-500 font-medium">Total Price</span>
                    <span className="text-3xl font-black text-indigo-600">${selectedService?.price}</span>
                  </div>
                </div>
              </div>
            </MotionDiv>
          )}

          {step === 'success' && (
            <MotionDiv
              key="success-step"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white rounded-[40px] shadow-2xl border border-slate-50 max-w-2xl mx-auto"
            >
              <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                <CheckCircle size={48} />
              </div>
              <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Great Choice!</h2>
              <p className="text-slate-500 mb-8 max-w-md mx-auto">
                Your appointment for <span className="font-bold text-indigo-600">{selectedService?.name}</span> on <span className="font-bold text-indigo-600">{selectedDate?.toLocaleDateString()} at {selectedTime}</span> has been confirmed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center px-8">
                <button 
                  onClick={resetBooking}
                  className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  Return to Homepage
                </button>
                <button 
                  onClick={handleAddToCalendar}
                  className="px-8 py-4 bg-slate-50 text-slate-600 border border-slate-200 rounded-2xl font-bold hover:bg-slate-100 transition-all"
                >
                  Add to Calendar
                </button>
              </div>
            </MotionDiv>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar currentView={view} onNavigate={setView} />
      
      {/* Toast Notification Overlay */}
      <AnimatePresence>
        {notification && (
          <MotionDiv
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="fixed top-20 right-4 z-[100] w-full max-w-sm pointer-events-auto"
          >
            <div className={`p-4 rounded-2xl shadow-2xl border flex items-start gap-3 ${
              notification.type === 'success' ? 'bg-white border-emerald-100' : 'bg-white border-blue-100'
            }`}>
              <div className={`p-2 rounded-xl ${
                notification.type === 'success' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
              }`}>
                {notification.type === 'success' ? <CheckCircle size={20} /> : <Info size={20} />}
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-slate-900">
                  {notification.type === 'success' ? 'Success' : 'Information'}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">{notification.message}</p>
              </div>
              <button onClick={() => setNotification(null)} className="text-slate-300 hover:text-slate-500">
                <X size={16} />
              </button>
            </div>
          </MotionDiv>
        )}
      </AnimatePresence>

      <main className="flex-1">
        {view === 'home' && (
          <>
            <Hero onBookClick={handleBookingStart} />
            
            <section id="features" className="max-w-7xl mx-auto px-4 py-20">
              <div className="text-center mb-16">
                <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Why Businesses Trust SyncroBook</h2>
                <p className="text-slate-500 max-w-2xl mx-auto">Enterprise-grade features scaled for professionals of all sizes. Simplify your workflow.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { title: 'Smart Scheduling', desc: 'Intelligent algorithm suggests best slots based on your traffic patterns.', icon: Sparkles },
                  { title: 'Real-time Analytics', desc: 'Detailed dashboards tracking your revenue and growth.', icon: Loader2 },
                  { title: 'Global Reach', desc: 'Support for multiple timezones and currencies.', icon: CheckCircle }
                ].map((feature, i) => (
                  <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                      <feature.icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {view === 'booking' && renderBookingFlow()}

        {view === 'admin' && <Dashboard onNotify={(msg, type) => showToast(msg, type)} />}
      </main>

      <SmartAssistant />

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <CheckCircle size={18} />
            </div>
            <span className="font-bold text-slate-900">SyncroBook</span>
          </div>
          <p className="text-slate-400 text-sm">© 2024 SyncroBook Inc. All rights reserved.</p>
          <div className="flex justify-center gap-8 mt-6">
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors text-xs font-medium uppercase tracking-widest">Privacy</a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors text-xs font-medium uppercase tracking-widest">Terms</a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors text-xs font-medium uppercase tracking-widest">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
