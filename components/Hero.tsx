
import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronRight, CheckCircle } from 'lucide-react';

// Cast motion.div to any to bypass strict property check errors in environments with mismatched types
const MotionDiv = motion.div as any;

interface HeroProps {
  onBookClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  const scrollToFeatures = () => {
    const element = document.getElementById('features');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative overflow-hidden pt-20 pb-20 lg:pt-32 lg:pb-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-300 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-200 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-medium mb-6">
              <CheckCircle size={16} />
              Trusted by 500+ businesses worldwide
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              Modern Booking for <br />
              <span className="text-indigo-600">Dynamic Professionals</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl">
              SyncroBook streamlines your appointments with AI-driven scheduling, 
              interactive availability, and high-performance business tracking. 
              Elevate your customer experience today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-xl shadow-indigo-200 transition-all transform hover:-translate-y-1"
              >
                Book Your First Session
                <ChevronRight size={20} />
              </button>
              <button 
                onClick={scrollToFeatures}
                className="inline-flex items-center justify-center px-8 py-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-semibold transition-all"
              >
                View Features
              </button>
            </div>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100">
               <img 
                src="https://picsum.photos/seed/booking/800/600" 
                alt="Booking Dashboard" 
                className="rounded-2xl w-full h-auto object-cover shadow-inner"
              />
              <div className="absolute -bottom-6 -left-6 bg-indigo-600 text-white p-6 rounded-2xl shadow-xl hidden md:block">
                <div className="text-3xl font-bold mb-1">98%</div>
                <div className="text-sm opacity-80">Customer Satisfaction</div>
              </div>
              <div className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
                <div className="flex items-center gap-3 text-emerald-600 font-bold">
                  <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center">
                    <Calendar size={20} />
                  </div>
                  +12 Today
                </div>
                <div className="text-sm text-slate-500 mt-1">New Appointments</div>
              </div>
            </div>
          </MotionDiv>
        </div>
      </div>
    </div>
  );
};

export default Hero;
