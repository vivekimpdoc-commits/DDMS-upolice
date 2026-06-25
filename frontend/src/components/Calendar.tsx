import { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, User, Clock, MapPin } from 'lucide-react';
import { useHierarchy } from '../context/HierarchyContext';

const Calendar = () => {
  const [duties, setDuties] = useState<any[]>([]);
  const { hierarchy } = useHierarchy();
  
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const params = new URLSearchParams({ level: hierarchy.level, value: hierarchy.value });
    fetch(`http://localhost:3001/api/duties?${params.toString()}`)
      .then(res => res.json())
      .then(data => setDuties(data))
      .catch(console.error);
  }, [hierarchy]);

  const days = ['Somvar (Mon)', 'Mangalvar (Tue)', 'Budhvar (Wed)', 'Guruvar (Thu)', 'Shukravar (Fri)', 'Shanivar (Sat)', 'Ravivar (Sun)'];
  const monthNamesHindi = ["जनवरी (Jan)", "फरवरी (Feb)", "मार्च (Mar)", "अप्रैल (Apr)", "मई (May)", "जून (Jun)", "जुलाई (Jul)", "अगस्त (Aug)", "सितंबर (Sep)", "अक्टूबर (Oct)", "नवंबर (Nov)", "दिसंबर (Dec)"];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    const day = new Date(year, month, 1).getDay();
    // Convert JS Sunday (0) to our Sunday (6), and shift others
    return day === 0 ? 6 : day - 1;
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayIndex = getFirstDayOfMonth(year, month);
  
  // Total cells in grid (usually 35 or 42)
  const totalCells = Math.ceil((daysInMonth + firstDayIndex) / 7) * 7;

  const getDutiesForDate = (day: number) => {
    const formattedDay = String(day).padStart(2, '0');
    const formattedMonth = String(month + 1).padStart(2, '0');
    const dateString = `${formattedDay}-${formattedMonth}-${year}`;
    
    return duties.filter(duty => duty.dueDate === dateString);
  };
  
  const isToday = (day: number) => {
    const today = new Date();
    return day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  };

  const getPriorityColors = (priority: string = '') => {
    if (priority.includes('उच्च') || priority.toLowerCase().includes('high')) {
      return {
        bg: 'bg-red-50',
        border: 'border-red-200',
        text: 'text-red-700',
        subtext: 'text-red-500',
        tooltip: 'bg-red-900 border-red-700'
      };
    }
    if (priority.includes('मध्यम') || priority.toLowerCase().includes('medium')) {
      return {
        bg: 'bg-amber-50',
        border: 'border-amber-200',
        text: 'text-amber-700',
        subtext: 'text-amber-500',
        tooltip: 'bg-amber-900 border-amber-700'
      };
    }
    return {
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      text: 'text-emerald-700',
      subtext: 'text-emerald-500',
      tooltip: 'bg-emerald-900 border-emerald-700'
    };
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 bg-gray-50 custom-scrollbar flex flex-col h-full max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-lg font-bold text-[#1a2942] flex items-center">
            <CalendarIcon size={20} className="mr-2 text-[#c8a97e]" />
            ड्यूटी कैलेंडर (Duty Schedule)
          </h1>
          <div className="mt-1.5 flex gap-3 text-[11px] font-medium text-gray-500">
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> उच्च (High)</span>
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div> मध्यम (Medium)</span>
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> सामान्य (Low)</span>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-lg border border-gray-200 shadow-sm">
          <button onClick={prevMonth} className="text-gray-400 hover:text-[#1a2942] transition-colors"><ChevronLeft size={16} /></button>
          <span className="font-bold text-[#1a2942] text-sm min-w-[100px] text-center">
            {monthNamesHindi[month]} {year}
          </span>
          <button onClick={nextMonth} className="text-gray-400 hover:text-[#1a2942] transition-colors"><ChevronRight size={16} /></button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 bg-white border border-[#e2e8f0] rounded-lg shadow-sm flex flex-col min-h-0">
        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-gray-100 bg-[#f8fafc] rounded-t-lg">
          {days.map((day, i) => (
            <div key={i} className="py-2 text-center border-r border-gray-100 last:border-r-0">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">{day}</span>
            </div>
          ))}
        </div>
        
        {/* Dates Grid */}
        <div className="flex-1 grid grid-cols-7 auto-rows-fr">
          {Array.from({ length: totalCells }).map((_, i) => {
            const dayNumber = i - firstDayIndex + 1;
            const isCurrentMonth = dayNumber > 0 && dayNumber <= daysInMonth;
            const dayDuties = isCurrentMonth ? getDutiesForDate(dayNumber) : [];
            const today = isCurrentMonth && isToday(dayNumber);
            
            return (
              <div key={i} className={`border-r border-b border-gray-100 p-1.5 flex flex-col ${!isCurrentMonth ? 'bg-gray-50/50' : 'bg-white'}`}>
                <div className="flex justify-between items-start mb-0.5">
                  <span className={`text-[11px] font-semibold w-5 h-5 flex items-center justify-center rounded-full ${!isCurrentMonth ? 'text-gray-400' : today ? 'bg-[#c8a97e] text-white shadow-sm' : 'text-gray-700'}`}>
                    {isCurrentMonth ? dayNumber : ''}
                  </span>
                  {dayDuties.length > 0 && (
                     <span className="text-[9px] font-bold text-[#1a2942] bg-gray-100 px-1 py-0 rounded-sm border border-gray-200">
                       {dayDuties.length} Duty
                     </span>
                  )}
                </div>
                
                <div className="flex-1 space-y-1 mt-0.5 overflow-visible relative z-10 custom-scrollbar overflow-y-auto max-h-[80px]">
                  {dayDuties.map(duty => {
                    const colors = getPriorityColors(duty.priority);
                    return (
                      <div key={duty.id} className={`${colors.bg} border ${colors.border} p-1 rounded text-[9px] leading-tight cursor-pointer hover:shadow-sm transition-all group relative`}>
                        <div className="truncate flex items-center gap-1">
                          <span className={`font-bold ${colors.text}`}>{duty.officerName?.split(' ')[0] || "Officer"}</span>
                          <span className={`${colors.subtext} truncate`}>{duty.title}</span>
                        </div>
                        
                        {/* Tooltip */}
                        <div className={`absolute hidden group-hover:block z-50 text-white p-2.5 rounded-lg shadow-xl -top-16 left-1/2 transform -translate-x-1/2 w-56 text-xs whitespace-normal border ${colors.tooltip}`}>
                          <div className="flex items-center gap-2 mb-1 border-b border-white/20 pb-1">
                            <span className="font-bold text-white text-xs">{duty.title}</span>
                          </div>
                          <div className="space-y-1 pt-1 text-[11px]">
                            <p className="flex items-center gap-1.5 text-gray-100"><User size={10} className="opacity-70"/> {duty.officerName}</p>
                            <p className="flex items-center gap-1.5 text-gray-200"><MapPin size={10} className="opacity-70"/> {duty.address || 'Location Not Specified'}</p>
                            <p className="flex items-center gap-1.5 text-gray-300"><Clock size={10} className="opacity-70"/> Priority: {duty.priority || 'Normal'}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
