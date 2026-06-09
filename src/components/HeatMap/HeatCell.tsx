import React, { memo } from 'react';
import type { HeatMapCell } from '@/types';
import { adjustColorIntensity } from '@/utils/colorUtils';

interface HeatCellProps {
  cell: HeatMapCell;
  onClick: (date: string) => void;
}

const HeatCell: React.FC<HeatCellProps> = memo(({ cell, onClick }) => {
  const { day, inMonth, record, isToday, isHighlighted, date } = cell;

  const getBackgroundColor = () => {
    if (!record) {
      return isHighlighted ? 'rgba(177, 151, 252, 0.2)' : 'rgba(156, 163, 175, 0.15)';
    }
    return adjustColorIntensity(record.color, record.intensity);
  };

  const getBorderStyle = () => {
    if (isToday) {
      return '2px solid #6366f1';
    }
    if (isHighlighted) {
      return '2px solid rgba(177, 151, 252, 0.8)';
    }
    return '1px solid transparent';
  };

  const getTextColor = () => {
    if (!inMonth) return 'text-gray-300';
    if (!record) return 'text-gray-500';
    return 'text-white font-medium';
  };

  return (
    <button
      onClick={() => onClick(date)}
      className={`
        w-9 h-9 md:w-10 md:h-10 rounded-lg
        flex items-center justify-center
        text-xs transition-all duration-200
        hover:scale-110 hover:shadow-lg
        focus:outline-none focus:ring-2 focus:ring-indigo-300
        ${isHighlighted ? 'animate-breathe' : ''}
        ${!inMonth ? 'opacity-40' : ''}
      `}
      style={{
        backgroundColor: getBackgroundColor(),
        border: getBorderStyle(),
      }}
      title={record ? `${date}: ${record.text}` : date}
    >
      <span className={getTextColor()}>{day}</span>
    </button>
  );
});

HeatCell.displayName = 'HeatCell';

export default HeatCell;
