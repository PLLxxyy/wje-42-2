import React, { useState, useCallback } from 'react';
import { Shuffle, X } from 'lucide-react';
import { useMoodStore } from '@/hooks/useMoodStore';
import { getEmotionByColor, getTextColorForBackground } from '@/utils/colorUtils';
import type { MoodRecord } from '@/types';

interface RandomReviewProps {
  isOpen: boolean;
  onClose: () => void;
}

const RandomReview: React.FC<RandomReviewProps> = ({ isOpen, onClose }) => {
  const records = useMoodStore((state) => state.records);

  const [selectedRecord, setSelectedRecord] = useState<MoodRecord | null>(null);
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  const [showContent, setShowContent] = useState<boolean>(false);

  const getRandomRecord = useCallback(() => {
    if (records.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * records.length);
    return records[randomIndex];
  }, [records]);

  const handleDraw = () => {
    setIsFlipping(true);
    setShowContent(false);
    
    setTimeout(() => {
      const record = getRandomRecord();
      setSelectedRecord(record);
      setIsFlipping(false);
      setShowContent(true);
    }, 600);
  };

  React.useEffect(() => {
    if (isOpen && !selectedRecord) {
      handleDraw();
    }
    if (!isOpen) {
      setSelectedRecord(null);
      setShowContent(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  if (records.length === 0) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
        <div className="relative bg-white rounded-3xl w-full max-w-md p-8 text-center">
          <p className="text-gray-600 mb-4">还没有任何心情记录哦～</p>
          <p className="text-gray-400 text-sm mb-6">先去记录一些心情，再来抽签吧</p>
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition-colors"
          >
            好的
          </button>
        </div>
      </div>
    );
  }

  const textColor = selectedRecord
    ? getTextColorForBackground(selectedRecord.color)
    : '#ffffff';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md">
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div
          className="relative w-full h-80 perspective-1000"
          style={{ perspective: '1000px' }}
        >
          <div
            className={`
              absolute inset-0 transition-transform duration-700
              ${isFlipping ? 'animate-flip' : ''}
            `}
            style={{
              transformStyle: 'preserve-3d',
            }}
          >
            <div
              className="absolute inset-0 rounded-3xl shadow-2xl flex flex-col items-center justify-center"
              style={{
                backgroundColor: selectedRecord?.color || '#B197FC',
                backfaceVisibility: showContent ? 'hidden' : 'visible',
              }}
            >
              {!showContent && (
                <div className="text-center">
                  <div className="text-6xl mb-4">🎴</div>
                  <p className="text-xl font-display text-white/90">
                    {isFlipping ? '抽签中...' : '点击翻开'}
                  </p>
                  <p className="text-sm text-white/70 mt-2">
                    随机回顾某一天的心情
                  </p>
                </div>
              )}
            </div>

            {showContent && selectedRecord && (
              <div
                className="absolute inset-0 rounded-3xl shadow-2xl p-8 flex flex-col"
                style={{
                  backgroundColor: selectedRecord.color,
                  color: textColor,
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-2xl font-display">{selectedRecord.date}</p>
                    <p className="text-sm opacity-80">
                      {getEmotionByColor(selectedRecord.color)}
                      {' · '}
                      强度 {Math.round(selectedRecord.intensity * 100)}%
                    </p>
                  </div>
                  <div
                    className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center"
                  >
                    <span className="text-2xl">✨</span>
                  </div>
                </div>

                <div className="flex-1 flex items-center justify-center">
                  <p className="text-lg leading-relaxed text-center">
                    "{selectedRecord.text}"
                  </p>
                </div>

                <div className="text-center text-sm opacity-70">
                  <p>这一天的你，是这样的心情</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-center mt-6 gap-4">
          <button
            onClick={handleDraw}
            disabled={isFlipping}
            className="
              flex items-center gap-2 px-6 py-3 rounded-xl
              bg-white text-gray-700 font-medium
              hover:bg-gray-50 hover:shadow-lg
              transition-all disabled:opacity-50
            "
          >
            <Shuffle className="w-5 h-5" />
            再抽一次
          </button>
        </div>
      </div>
    </div>
  );
};

export default RandomReview;
