import type { WordCloudItem, MoodRecord } from '@/types';
import { STOP_WORDS, WORD_CLOUD_MAX_WORDS, EMOTION_COLORS } from '@/constants';

export function segmentChinese(text: string): string[] {
  const cleanText = text.replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s]/g, ' ');
  
  const words: string[] = [];
  const chineseChars = cleanText.match(/[\u4e00-\u9fa5]+/g) || [];
  
  chineseChars.forEach(chunk => {
    for (let len = 4; len >= 2; len--) {
      for (let i = 0; i <= chunk.length - len; i++) {
        words.push(chunk.slice(i, i + len));
      }
    }
    for (let i = 0; i < chunk.length; i++) {
      words.push(chunk[i]);
    }
  });
  
  const englishWords = cleanText.match(/[a-zA-Z]+/g) || [];
  words.push(...englishWords);
  
  return words.map(w => w.trim()).filter(w => w.length > 0);
}

export function extractWords(records: MoodRecord[]): WordCloudItem[] {
  const wordCount = new Map<string, number>();
  
  records.forEach(record => {
    if (!record.text) return;
    const words = segmentChinese(record.text);
    words.forEach(word => {
      if (!STOP_WORDS.has(word) && word.length >= 1) {
        wordCount.set(word, (wordCount.get(word) || 0) + 1);
      }
    });
  });
  
  const wordArray = Array.from(wordCount.entries())
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, WORD_CLOUD_MAX_WORDS);
  
  if (wordArray.length === 0) return [];
  
  const maxCount = wordArray[0].count;
  const minCount = wordArray[wordArray.length - 1].count;
  const minSize = 14;
  const maxSize = 42;
  
  return wordArray.map((item, index) => {
    const normalizedCount = maxCount === minCount 
      ? 0.5 
      : (item.count - minCount) / (maxCount - minCount);
    const size = minSize + normalizedCount * (maxSize - minSize);
    const colorIndex = index % EMOTION_COLORS.length;
    
    return {
      word: item.word,
      count: item.count,
      size: Math.round(size),
      color: EMOTION_COLORS[colorIndex].hex,
    };
  });
}

export function filterRecordsByWord(
  records: MoodRecord[],
  word: string
): MoodRecord[] {
  return records.filter(r => r.text.includes(word));
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function getTextLength(text: string): number {
  return text.length;
}

export function validateText(text: string, maxLength: number): { valid: boolean; message?: string } {
  if (text.length === 0) {
    return { valid: false, message: '请输入心情文字' };
  }
  if (text.length > maxLength) {
    return { valid: false, message: `文字不能超过${maxLength}字` };
  }
  return { valid: true };
}
