import { useMemo } from 'react';
import { useMoodStore } from './useMoodStore';
import { extractWords, filterRecordsByWord } from '@/utils/textUtils';
import type { WordCloudItem, MoodRecord } from '@/types';

export function useWordCloud() {
  const records = useMoodStore((state) => state.records);
  const setHighlightWord = useMoodStore((state) => state.setHighlightWord);
  const highlightWord = useMoodStore((state) => state.highlightWord);

  const words = useMemo<WordCloudItem[]>(() => {
    return extractWords(records);
  }, [records]);

  const topWords = useMemo<WordCloudItem[]>(() => {
    return words.slice(0, 10);
  }, [words]);

  const filterByWord = (word: string): MoodRecord[] => {
    return filterRecordsByWord(records, word);
  };

  const selectWord = (word: string | null) => {
    setHighlightWord(word);
  };

  return {
    words,
    topWords,
    filterByWord,
    selectWord,
    selectedWord: highlightWord,
  };
}
