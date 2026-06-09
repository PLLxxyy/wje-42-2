import type { EmotionColor } from '@/types';

export const EMOTION_COLORS: EmotionColor[] = [
  { name: 'red', hex: '#FF6B6B', emotion: '强烈' },
  { name: 'orange', hex: '#FFA94D', emotion: '快乐' },
  { name: 'yellow', hex: '#FFE066', emotion: '平静' },
  { name: 'green', hex: '#69DB7C', emotion: '舒适' },
  { name: 'teal', hex: '#38D9A9', emotion: '冷静' },
  { name: 'blue', hex: '#4DABF7', emotion: '低落' },
  { name: 'purple', hex: '#B197FC', emotion: '复杂' },
];

export const MAX_TEXT_LENGTH = 100;
export const STORAGE_KEY = 'mood_diary_records';
export const DEFAULT_PORT = 5173;
export const WORD_CLOUD_MAX_WORDS = 50;
export const MIN_INTENSITY = 0.2;
export const MAX_INTENSITY = 1.0;

export const WEEK_DAYS = ['一', '二', '三', '四', '五', '六', '日'];
export const MONTH_NAMES = [
  '一月', '二月', '三月', '四月', '五月', '六月',
  '七月', '八月', '九月', '十月', '十一月', '十二月'
];

export const STOP_WORDS = new Set([
  '的', '了', '是', '我', '有', '和', '就', '不', '人', '都', '一', '一个',
  '上', '也', '很', '到', '说', '要', '去', '你', '会', '着', '没有', '看',
  '好', '自己', '这', '那', '啊', '吗', '吧', '呢', '哦', '哈', '啦', '呀',
  '今天', '昨天', '明天', '今天', '今日', '昨日', '明日',
  '在', '与', '及', '等', '但', '而', '或', '个', '之', '以', '为',
  '还', '又', '再', '只', '能', '可以', '可能', '应该',
]);
