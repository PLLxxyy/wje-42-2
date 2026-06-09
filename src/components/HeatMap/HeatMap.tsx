import React from 'react';
import HeatCell from './HeatCell';
import { useHeatMap } from '@/hooks/useHeatMap';
import { useMoodStore } from '@/hooks/useMoodStore';
import { EMOTION_COLORS } from '@/constants';

interface HeatMapProps {
  onDateClick: (date: string) => void;
}

const HeatMap: React.FC<HeatMapProps> = ({ onDateClick }) => {
  const { cells, weekDays, monthStats } = useHeatMap();
  const highlightWord = useMoodStore((state) => state.highlightWord);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg animate-float-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-display text-gray-800">月度心情热力图</h3>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>已记录 {monthStats.recordedDays}/{monthStats.totalDays} 天</span>
          <span className="text-gray-300">|</span>
          <span>主情绪：{monthStats.dominantEmotion}</span>
        </div>
      </div>

      {highlightWord && (
        <div className="mb-4 px-4 py-2 bg-purple-50 text-purple-600 rounded-lg text-sm flex items-center justify-between">
          <span>正在筛选包含「{highlightWord}」的记录</span>
          <button
            onClick={() => useMoodStore.getState().setHighlightWord(null)}
            className="text-purple-400 hover:text-purple-600 transition-colors"
          >
            清除筛选
          </button>
        </div>
      )}

      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="h-8 flex items-center justify-center text-xs font-medium text-gray-400"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="space-y-1">
        {cells.map((row, rowIndex) => (
          <div key={rowIndex} className="grid grid-cols-7 gap-1">
            {row.map((cell) => (
              <HeatCell
                key={cell.date}
                cell={cell}
                onClick={onDateClick}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <span className="text-xs text-gray-400">情绪色谱：</span>
          {EMOTION_COLORS.map((color) => (
            <div key={color.name} className="flex items-center gap-1">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: color.hex }}
              />
              <span className="text-xs text-gray-500">{color.emotion}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeatMap;
