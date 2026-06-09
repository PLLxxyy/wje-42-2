import { EMOTION_COLORS, MIN_INTENSITY, MAX_INTENSITY } from '@/constants';
import type { EmotionColor } from '@/types';

export function getEmotionColors(): EmotionColor[] {
  return EMOTION_COLORS;
}

export function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function adjustColorIntensity(hex: string, intensity: number): string {
  const clampedIntensity = Math.max(MIN_INTENSITY, Math.min(MAX_INTENSITY, intensity));
  return hexToRgba(hex, clampedIntensity);
}

export function getEmotionByColor(hex: string): string {
  const color = EMOTION_COLORS.find(c => c.hex === hex);
  return color?.emotion || '未知';
}

export function getRandomEmotionColor(): EmotionColor {
  return EMOTION_COLORS[Math.floor(Math.random() * EMOTION_COLORS.length)];
}

export function getTextColorForBackground(bgHex: string): string {
  const r = parseInt(bgHex.slice(1, 3), 16);
  const g = parseInt(bgHex.slice(3, 5), 16);
  const b = parseInt(bgHex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#1a1a2e' : '#ffffff';
}

export function generateGradientColor(index: number, total: number): string {
  const colors = EMOTION_COLORS.map(c => c.hex);
  const position = index / total;
  const colorIndex = Math.floor(position * (colors.length - 1));
  return colors[colorIndex % colors.length];
}
