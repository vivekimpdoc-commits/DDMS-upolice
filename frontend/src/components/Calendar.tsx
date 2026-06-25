import { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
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

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-gray-50 custom-scrollbar flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-[#1a2942] flex items-center">
            <CalendarIcon size={24} className="mr-2 text-[#c8a97e]" />
            ड्यूटी कैलेंडर (Duty Schedule)
          </h1>
        </div>
        <div className="flex items-center space-x-4 bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
          <button onClick={prevMonth} className="text-gray-400 hover:text-[#1a2942] transition-colors"><ChevronLeft size={20} /></button>
          <span className="font-bold text-[#1a2942] min-w-[120px] text-center">
            {monthNamesHindi[month]} {year}
          </span>
          <button onClick={nextMonth} className="text-gray-400 hover:text-[#1a2942] transition-colors"><ChevronRight size={20} /></button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 bg-white border border-[#e2e8f0] rounded-xl shadow-sm flex flex-col">
        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-gray-100 bg-[#f8fafc] rounded-t-xl">
          {days.map((day, i) => (
            <div key={i} className="p-3 text-center border-r border-gray-100 last:border-r-0">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">{day}</span>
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
              <div key={i} className={`border-r border-b border-gray-100 p-2 overflow-hidden flex flex-col ${!isCurrentMonth ? 'bg-gray-50/50' : 'bg-white'}`}>
                <div className="flex justify-between items-start mb-1">
                  <span className={`text-sm font-semibold w-7 h-7 flex items-center justify-center rounded-full ${!isCurrentMonth ? 'text-gray-400' : today ? 'bg-[#c8a97e] text-white' : 'text-gray-700'}`}>
                    {isCurrentMonth ? dayNumber : ''}
                  </span>
                  {dayDuties.length > 0 && (
                     <span className="text-[10px] font-bold text-blue-600 bg-blue-100 px-1.5 rounded-full">{dayDuties.length}</span>
                  )}
                </div>
                
                <div className="flex-1 space-y-1 mt-1 overflow-y-auto custom-scrollbar pr-1">
                  {dayDuties.map(duty => (
                    <div key={duty.id} className="bg-blue-50 border border-blue-100 p-1.5 rounded text-[10px] cursor-pointer hover:bg-blue-100 transition-colors group relative">
                      <div className="truncate">
                        <span className="font-bold text-blue-700">{duty.officerName?.split(' ')[0] || "Officer"}</span>
                        <span className="text-blue-500 ml-1">{duty.title}</span>
                      </div>
                      
                      {/* Tooltip */}
                      <div className="absolute hidden group-hover:block z-50 bg-gray-900 text-white p-2.5 rounded-lg shadow-xl -top-12 left-1/2 transform -translate-x-1/2 w-56 text-xs whitespace-normal border border-gray-700">
                        <p className="font-bold text-blue-300">{duty.title}</p>
                        <p className="text-gray-200 mt-1">{duty.officerName}</p>
                        <p className="text-gray-400 mt-1 text-[10px]">{duty.address || 'Location Not Specified'}</p>
                      </div>
                    </div>
                  ))}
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
