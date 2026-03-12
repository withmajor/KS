
import React from 'react';

interface CalendarViewProps {
  currentMonth: Date;
  setCurrentMonth: (date: Date) => void;
  highlightedDates: string[];
  onDateSelect: (date: string) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ currentMonth, setCurrentMonth, highlightedDates, onDateSelect }) => {
  const daysOfWeek = ['일', '월', '화', '수', '목', '금', '토'];
  
  const changeMonth = (offset: number) => {
    const newMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + offset, 1);
    setCurrentMonth(newMonth);
  };

  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const date = new Date(year, month, 1);
    const days = [];
    while (date.getMonth() === month) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return days;
  };

  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  const daysInMonth = getDaysInMonth();

  const renderCell = (day: Date) => {
    // FIX: Use local time components explicitly to avoid UTC conversion issues.
    // 'day.toISOString()' converts to UTC, which can result in the previous date 
    // for users in timezones ahead of UTC (like Korea).
    const year = day.getFullYear();
    const month = String(day.getMonth() + 1).padStart(2, '0');
    const dateNum = String(day.getDate()).padStart(2, '0');
    
    // Construct the date string strictly as YYYY-MM-DD based on local calendar value
    const dateString = `${year}-${month}-${dateNum}`;
    
    const hasData = highlightedDates.includes(dateString);

    let cellClasses = "relative w-full h-20 text-center rounded-lg transition-colors flex flex-col justify-center items-center text-lg";
    if (hasData) {
      cellClasses += " bg-white text-slate-800 font-bold shadow-sm hover:bg-blue-100 cursor-pointer";
    } else {
      cellClasses += " bg-slate-50 text-slate-400 cursor-not-allowed";
    }
    
    return (
        <button 
            key={dateString} // Use dateString as key to be unique and consistent
            disabled={!hasData} 
            onClick={() => onDateSelect(dateString)} 
            className={cellClasses}
        >
            <span>{day.getDate()}</span>
            {hasData && <div className="absolute bottom-2 w-2 h-2 bg-blue-500 rounded-full"></div>}
        </button>
    )
  };

  return (
    <div className="p-4 bg-slate-100 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4 px-2">
        <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-slate-200">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h2 className="text-2xl font-bold text-blue-800">
          {currentMonth.getFullYear()}년 {currentMonth.toLocaleString('default', { month: 'long' })}
        </h2>
        <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-slate-200">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
      
      <div className="grid grid-cols-7 gap-2 text-center font-semibold text-slate-500 mb-2">
        {daysOfWeek.map(day => <div key={day} className="py-2">{day}</div>)}
      </div>

      <div className="grid grid-cols-7 gap-2 flex-grow">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`}></div>)}
        {daysInMonth.map(day => renderCell(day))}
      </div>
    </div>
  );
};

export default CalendarView;
