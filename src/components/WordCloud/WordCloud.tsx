import React, { useMemo } from 'react';
import { useWordCloud } from '@/hooks/useWordCloud';
import type { WordCloudItem } from '@/types';

interface WordCloudProps {
  maxWords?: number;
}

const WordCloud: React.FC<WordCloudProps> = ({ maxWords = 30 }) => {
  const { words, selectWord, selectedWord } = useWordCloud();

  const displayWords = useMemo(() => {
    return words.slice(0, maxWords);
  }, [words, maxWords]);

  const positions = useMemo(() => {
    return displayWords.map((_, i) => ({
      left: `${10 + (i * 17) % 80}%`,
      top: `${15 + (i * 23) % 70}%`,
      rotate: (i % 3 === 0 ? -1 : i % 3 === 1 ? 1 : 0) * (Math.random() * 10),
    }));
  }, [displayWords.length]);

  const handleWordClick = (word: WordCloudItem) => {
    if (selectedWord === word.word) {
      selectWord(null);
    } else {
      selectWord(word.word);
    }
  };

  if (displayWords.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-lg h-64 flex items-center justify-center">
        <p className="text-gray-400 text-sm">记录一些心情，词云就会在这里出现 ✨</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg animate-float-in" style={{ animationDelay: '0.1s' }}>
      <h3 className="text-lg font-display text-gray-800 mb-4">心情词云</h3>
      <p className="text-xs text-gray-400 mb-4">点击词语可筛选相关日子</p>
      
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-50 to-purple-50/30 rounded-xl">
        {displayWords.map((word, index) => {
          const pos = positions[index];
          const isSelected = selectedWord === word.word;
          
          return (
            <button
              key={word.word}
              onClick={() => handleWordClick(word)}
              className={`
                absolute px-2 py-1 rounded-full
                transition-all duration-300 ease-out
                hover:scale-125 hover:z-10
                focus:outline-none focus:ring-2 focus:ring-purple-300
                ${isSelected ? 'scale-125 z-20' : ''}
              `}
              style={{
                left: pos.left,
                top: pos.top,
                transform: `rotate(${pos.rotate}deg) ${isSelected ? 'scale(1.25)' : ''}`,
                fontSize: `${word.size}px`,
                color: isSelected ? '#ffffff' : word.color,
                backgroundColor: isSelected ? word.color : 'transparent',
                fontWeight: isSelected ? 700 : 500,
                textShadow: isSelected ? 'none' : '0 1px 2px rgba(255,255,255,0.8)',
              }}
              title={`${word.word} (出现 ${word.count} 次)`}
            >
              {word.word}
            </button>
          );
        })}
      </div>

      {selectedWord && (
        <div className="mt-4 p-3 bg-purple-50 rounded-lg">
          <p className="text-sm text-purple-700">
            已筛选包含「<span className="font-semibold">{selectedWord}</span>」的记录
          </p>
        </div>
      )}
    </div>
  );
};

export default WordCloud;
