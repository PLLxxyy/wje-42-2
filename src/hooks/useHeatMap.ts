import { useMemo } from 'react';
import { useMoodStore } from './useMoodStore';
import { generateHeatMapCells, getMonthStats, getWeekDays } from '@/utils/dateUtils';
import type { HeatMapCell } from '@/types';

export function useHeatMap() {
  const records = useMoodStore((state) => state.records);
  const currentMonth = useMoodStore((state) => state.currentMonth);
  const highlightWord = useMoodStore((state) => state.highlightWord);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const cells = useMemo<HeatMapCell[][]>(() => {
    return generateHeatMapCells(year, month, records, highlightWord);
  }, [year, month, records, highlightWord]);

  const weekDays = useMemo(() => getWeekDays(), []);

  const monthStats = useMemo(() => {
    return getMonthStats(year, month, records);
  }, [year, month, records]);

  return {
    cells,
    weekDays,
    monthStats,
    year,
    month,
  };
}
