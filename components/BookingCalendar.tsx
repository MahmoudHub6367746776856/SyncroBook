
import React, { useState } from 'react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays, isBefore, startOfToday } from 'date-fns';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';

interface BookingCalendarProps {
  selectedDate: Date | null;
  onDateChange: (date: Date) => void;
  selectedTime: string | null;
  onTimeChange: (time: string) => void;
  availableSlots: string[];
}

const BookingCalendar: React.FC<BookingCalendarProps> = ({ 
  selectedDate, 
  onDateChange, 
  selectedTime, 
  onTimeChange,
  availableSlots 
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const renderHeader = () => {
    return (
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-slate-900">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200"
          >
            <ChevronLeft size={20} className="text-slate-600" />
          </button>
          <button 
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors border border-slate-200"
          >
            <ChevronRight size={20} className="text-slate-600" />
          </button>
        </div>
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const dateNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="text-center text-sm font-semibold text-slate-400 uppercase tracking-wider pb-4">
          {dateNames[i]}
        </div>
      );
    }
    return <div className="grid grid-cols-7">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;
    let formattedDate = "";

    const today = startOfToday();

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, "d");
        const cloneDay = day;
        const isDisabled = !isSameMonth(day, monthStart) || isBefore(day, today);
        const isSelected = selectedDate && isSameDay(day, selectedDate);

        days.push(
          <div
            key={day.toString()}
            className={`
              relative h-14 flex flex-col items-center justify-center cursor-pointer transition-all border border-transparent
              ${isDisabled ? 'text-slate-300 cursor-not-allowed' : 'text-slate-700 hover:border-indigo-200 hover:bg-indigo-50'}
              ${isSelected ? 'bg-indigo-600 text-white rounded-xl font-bold !hover:bg-indigo-600 z-10 shadow-lg' : ''}
              ${!isDisabled && !isSelected && isSameDay(day, today) ? 'text-indigo-600 font-bold border-indigo-200 rounded-xl' : ''}
              rounded-xl
            `}
            onClick={() => !isDisabled && onDateChange(cloneDay)}
          >
            <span className="text-sm">{formattedDate}</span>
            {!isDisabled && isSameDay(day, today) && (
              <div className={`w-1 h-1 rounded-full bg-indigo-500 absolute bottom-2 ${isSelected ? 'bg-white' : ''}`}></div>
            )}
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7 gap-1" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }
    return <div className="flex flex-col gap-1">{rows}</div>;
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
      <div className="grid lg:grid-cols-[1fr_240px] gap-8">
        <div>
          {renderHeader()}
          {renderDays()}
          {renderCells()}
        </div>

        <div className="border-l border-slate-100 pl-8 hidden lg:block">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
            <Clock size={16} />
            Available Time
          </h3>
          <div className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar pr-2">
            {selectedDate ? (
              availableSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => onTimeChange(time)}
                  className={`
                    w-full py-3 px-4 rounded-xl border text-sm font-medium transition-all
                    ${selectedTime === time 
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                      : 'border-slate-100 text-slate-600 hover:border-indigo-300 hover:bg-indigo-50'}
                  `}
                >
                  {time}
                </button>
              ))
            ) : (
              <div className="text-slate-400 text-sm text-center py-10">
                Select a date to view available slots
              </div>
            )}
          </div>
        </div>

        {/* Mobile Slots */}
        <div className="lg:hidden mt-6 border-t border-slate-100 pt-6">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Available Time</h3>
          <div className="grid grid-cols-3 gap-2">
            {selectedDate ? (
              availableSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => onTimeChange(time)}
                  className={`
                    py-2 px-3 rounded-lg border text-sm font-medium
                    ${selectedTime === time ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-200 text-slate-600'}
                  `}
                >
                  {time}
                </button>
              ))
            ) : (
              <div className="col-span-3 text-slate-400 text-center py-4">Select a date</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingCalendar;
