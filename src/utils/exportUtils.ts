import html2canvas from 'html2canvas';
import type { MoodRecord } from '@/types';
import { parseDate, formatDate, getYearDates, getDaysInMonth } from './dateUtils';
import { getEmotionByColor } from './colorUtils';

export async function exportToImage(
  element: HTMLElement,
  scale: number = 2
): Promise<string> {
  const canvas = await html2canvas(element, {
    scale,
    backgroundColor: '#FAF7FF',
    useCORS: true,
    logging: false,
  });
  return canvas.toDataURL('image/png');
}

export function downloadImage(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export function getYearRecords(
  records: MoodRecord[],
  year: number
): MoodRecord[] {
  return records.filter(r => parseDate(r.date).getFullYear() === year);
}

export interface YearlyExportData {
  year: number;
  totalRecords: number;
  monthlyData: {
    month: number;
    records: MoodRecord[];
    dominantEmotion: string;
  }[];
  colorDistribution: Record<string, number>;
  topRecords: MoodRecord[];
  allDays: {
    date: string;
    record?: MoodRecord;
  }[];
}

export function generateYearlyExportData(
  records: MoodRecord[],
  year: number
): YearlyExportData {
  const yearRecords = getYearRecords(records, year);
  
  const monthlyData = [];
  for (let month = 0; month < 12; month++) {
    const monthRecords = yearRecords.filter(r => parseDate(r.date).getMonth() === month);
    
    const colorCounts = new Map<string, number>();
    monthRecords.forEach(r => {
      colorCounts.set(r.color, (colorCounts.get(r.color) || 0) + 1);
    });
    
    let dominantEmotion = '无';
    let maxCount = 0;
    colorCounts.forEach((count, color) => {
      if (count > maxCount) {
        maxCount = count;
        dominantEmotion = getEmotionByColor(color);
      }
    });
    
    monthlyData.push({
      month,
      records: monthRecords,
      dominantEmotion,
    });
  }
  
  const colorDistribution: Record<string, number> = {};
  yearRecords.forEach(r => {
    const emotion = getEmotionByColor(r.color);
    colorDistribution[emotion] = (colorDistribution[emotion] || 0) + 1;
  });
  
  const sortedRecords = [...yearRecords].sort((a, b) => b.intensity - a.intensity);
  const topRecords = sortedRecords.slice(0, 5);
  
  const allDates = getYearDates(year);
  const recordMap = new Map(yearRecords.map(r => [r.date, r]));
  const allDays = allDates.map(date => ({
    date,
    record: recordMap.get(date),
  }));
  
  return {
    year,
    totalRecords: yearRecords.length,
    monthlyData,
    colorDistribution,
    topRecords,
    allDays,
  };
}

export function generateExportFileName(year: number): string {
  return `情绪日记_${year}年_${formatDate(new Date()).replace(/-/g, '')}.png`;
}

export async function exportRecordsAsJson(records: MoodRecord[]): Promise<void> {
  const dataStr = JSON.stringify({
    version: '1.0',
    exportedAt: Date.now(),
    records,
  }, null, 2);
  
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = `情绪日记备份_${formatDate(new Date()).replace(/-/g, '')}.json`;
  link.href = url;
  link.click();
  URL.revokeObjectURL(url);
}
