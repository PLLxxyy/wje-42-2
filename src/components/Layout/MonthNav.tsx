import React from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { useMoodStore } from '@/hooks/useMoodStore';
import { getMonthYearDisplay, getTodayStr } from '@/utils/dateUtils';
import { MONTH_NAMES } from '@/constants';

const MonthNav: React.FC = () => {
  const currentMonth = useMoodStore((state) => state.currentMonth);
  const setMonth = useMoodStore((state) => state.setMonth);

  const goToPrevMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() - 1);
    setMonth(newDate);
  };

  const goToNextMonth = () => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(newDate.getMonth() + 1);
    setMonth(newDate);
  };

  const goToToday = () => {
    setMonth(new Date());
  };

  const goToMonth = (month: number) => {
    const newDate = new Date(currentMonth);
    newDate.setMonth(month);
    setMonth(newDate);
  };

  const goToYear = (year: number) => {
    const newDate = new Date(currentMonth);
    newDate.setFullYear(year);
    setMonth(newDate);
  };

  const currentYear = currentMonth.getFullYear();
  const years = React.useMemo(() => {
    const current = new Date().getFullYear();
    return Array.from({ length: 5 }, (_, i) => current - 2 + i);
  }, []);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg animate-float-in">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={goToPrevMonth}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-display text-gray-800">
            {getMonthYearDisplay(currentMonth)}
          </h2>
        </div>

        <button
          onClick={goToNextMonth}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="flex items-center justify-center gap-3 mb-4">
        <button
          onClick={goToToday}
          className="
            flex items-center gap-2 px-4 py-2 rounded-full
            bg-indigo-50 text-indigo-600 text-sm font-medium
            hover:bg-indigo-100 transition-colors
          "
        >
          <Calendar className="w-4 h-4" />
          今天
        </button>
        <span className="text-gray-300">|</span>
        <span className="text-sm text-gray-500">{getTodayStr()}</span>
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap justify-center gap-1">
          {MONTH_NAMES.map((name, index) => (
            <button
              key={name}
              onClick={() => goToMonth(index)}
              className={`
                px-3 py-1 rounded-lg text-sm transition-all
                ${currentMonth.getMonth() === index
                  ? 'bg-indigo-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
                }
              `}
            >
              {name.slice(0, 1)}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {years.map((year) => (
            <button
              key={year}
              onClick={() => goToYear(year)}
              className={`
                px-3 py-1 rounded-lg text-sm transition-all
                ${currentYear === year
                  ? 'bg-purple-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
                }
              `}
            >
              {year}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MonthNav;
