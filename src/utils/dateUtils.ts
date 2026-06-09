import type { MoodRecord, HeatMapCell } from '@/types';
import { WEEK_DAYS } from '@/constants';

export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(year: number, month: number): number {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1;
}

export function getTodayStr(): string {
  return formatDate(new Date());
}

export function isSameDay(date1: string, date2: string): boolean {
  return date1 === date2;
}

export function isToday(dateStr: string): boolean {
  return isSameDay(dateStr, getTodayStr());
}

export function getMonthYearDisplay(date: Date): string {
  return `${date.getFullYear()}年 ${date.getMonth() + 1}月`;
}

export function getWeekDays(): string[] {
  return WEEK_DAYS;
}

export function generateHeatMapCells(
  year: number,
  month: number,
  records: MoodRecord[],
  highlightWord: string | null = null
): HeatMapCell[][] {
  const todayStr = getTodayStr();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const daysInPrevMonth = getDaysInMonth(year, month - 1);
  
  const recordMap = new Map<string, MoodRecord>();
  records.forEach(r => recordMap.set(r.date, r));
  
  const cells: HeatMapCell[][] = [];
  let currentRow: HeatMapCell[] = [];
  
  const highlightDates = new Set<string>();
  if (highlightWord) {
    records.forEach(r => {
      if (r.text.includes(highlightWord)) {
        highlightDates.add(r.date);
      }
    });
  }
  
  for (let i = firstDay - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    const dateStr = formatDate(new Date(prevYear, prevMonth, day));
    currentRow.push({
      date: dateStr,
      day,
      inMonth: false,
      record: recordMap.get(dateStr),
      isToday: dateStr === todayStr,
      isHighlighted: highlightDates.has(dateStr),
    });
  }
  
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = formatDate(new Date(year, month, day));
    const record = recordMap.get(dateStr);
    currentRow.push({
      date: dateStr,
      day,
      inMonth: true,
      record,
      isToday: dateStr === todayStr,
      isHighlighted: highlightDates.has(dateStr),
    });
    
    if (currentRow.length === 7) {
      cells.push(currentRow);
      currentRow = [];
    }
  }
  
  if (currentRow.length > 0) {
    const remaining = 7 - currentRow.length;
    const nextMonth = month === 11 ? 0 : month + 1;
    const nextYear = month === 11 ? year + 1 : year;
    for (let day = 1; day <= remaining; day++) {
      const dateStr = formatDate(new Date(nextYear, nextMonth, day));
      currentRow.push({
        date: dateStr,
        day,
        inMonth: false,
        record: recordMap.get(dateStr),
        isToday: dateStr === todayStr,
        isHighlighted: highlightDates.has(dateStr),
      });
    }
    cells.push(currentRow);
  }
  
  while (cells.length < 6) {
    const lastRow = cells[cells.length - 1];
    const lastDateStr = lastRow[lastRow.length - 1].date;
    const lastDate = parseDate(lastDateStr);
    const nextMonth = lastDate.getMonth() === 11 ? 0 : lastDate.getMonth() + 1;
    const nextYear = lastDate.getMonth() === 11 ? lastDate.getFullYear() + 1 : lastDate.getFullYear();
    
    const emptyRow: HeatMapCell[] = [];
    for (let i = 0; i < 7; i++) {
      const day = i + 1;
      const dateStr = formatDate(new Date(nextYear, nextMonth, day));
      emptyRow.push({
        date: dateStr,
        day,
        inMonth: false,
        record: recordMap.get(dateStr),
        isToday: dateStr === todayStr,
        isHighlighted: highlightDates.has(dateStr),
      });
    }
    cells.push(emptyRow);
  }
  
  return cells;
}

export function getMonthStats(
  year: number,
  month: number,
  records: MoodRecord[]
): { totalDays: number; recordedDays: number; dominantEmotion: string } {
  const daysInMonth = getDaysInMonth(year, month);
  const monthRecords = records.filter(r => {
    const d = parseDate(r.date);
    return d.getFullYear() === year && d.getMonth() === month;
  });
  
  const colorCounts = new Map<string, number>();
  monthRecords.forEach(r => {
    colorCounts.set(r.color, (colorCounts.get(r.color) || 0) + 1);
  });
  
  let dominantEmotion = '暂无记录';
  let maxCount = 0;
  colorCounts.forEach((count, color) => {
    if (count > maxCount) {
      maxCount = count;
      const emotionMap: Record<string, string> = {
        '#FF6B6B': '强烈',
        '#FFA94D': '快乐',
        '#FFE066': '平静',
        '#69DB7C': '舒适',
        '#38D9A9': '冷静',
        '#4DABF7': '低落',
        '#B197FC': '复杂',
      };
      dominantEmotion = emotionMap[color] || '未知';
    }
  });
  
  return {
    totalDays: daysInMonth,
    recordedDays: monthRecords.length,
    dominantEmotion,
  };
}

export function getYearDates(year: number): string[] {
  const dates: string[] = [];
  for (let month = 0; month < 12; month++) {
    const daysInMonth = getDaysInMonth(year, month);
    for (let day = 1; day <= daysInMonth; day++) {
      dates.push(formatDate(new Date(year, month, day)));
    }
  }
  return dates;
}
