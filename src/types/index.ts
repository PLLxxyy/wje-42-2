export interface MoodRecord {
  date: string;
  color: string;
  intensity: number;
  text: string;
  createdAt: number;
  updatedAt: number;
}

export interface WordCloudItem {
  word: string;
  count: number;
  size: number;
  color: string;
}

export interface HeatMapCell {
  date: string;
  day: number;
  inMonth: boolean;
  record?: MoodRecord;
  isToday: boolean;
  isHighlighted: boolean;
}

export interface EmotionColor {
  name: string;
  hex: string;
  emotion: string;
}

export type EmotionName = 'red' | 'orange' | 'yellow' | 'green' | 'teal' | 'blue' | 'purple';
