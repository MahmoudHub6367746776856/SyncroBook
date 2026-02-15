
import React from 'react';
import { Calendar, LayoutDashboard, Home, User } from 'lucide-react';

interface NavbarProps {
  currentView: 'home' | 'booking' | 'admin';
  onNavigate: (view: 'home' | 'booking' | 'admin') => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 transition-transform group-hover:scale-105">
              <Calendar size={24} />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
              SyncroBook
            </span>
          </div>

          <div className="hidden md:flex gap-8">
            <button 
              onClick={() => onNavigate('home')}
              className={`flex items-center gap-2 font-medium transition-colors ${currentView === 'home' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-500'}`}
            >
              <Home size={18} />
              Home
            </button>
            <button 
              onClick={() => onNavigate('booking')}
              className={`flex items-center gap-2 font-medium transition-colors ${currentView === 'booking' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-500'}`}
            >
              <Calendar size={18} />
              Book Now
            </button>
            <button 
              onClick={() => onNavigate('admin')}
              className={`flex items-center gap-2 font-medium transition-colors ${currentView === 'admin' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-500'}`}
            >
              <LayoutDashboard size={18} />
              Admin
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
              <User size={18} />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
