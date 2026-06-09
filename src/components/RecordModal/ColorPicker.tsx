import React from 'react';
import { EMOTION_COLORS, MIN_INTENSITY, MAX_INTENSITY } from '@/constants';
import type { EmotionColor } from '@/types';

interface ColorPickerProps {
  selectedColor: string;
  intensity: number;
  onColorChange: (color: string) => void;
  onIntensityChange: (intensity: number) => void;
}

const ColorPicker: React.FC<ColorPickerProps> = ({
  selectedColor,
  intensity,
  onColorChange,
  onIntensityChange,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          选择代表心情的颜色
        </label>
        <div className="grid grid-cols-7 gap-3">
          {EMOTION_COLORS.map((color: EmotionColor) => {
            const isSelected = selectedColor === color.hex;
            return (
              <button
                key={color.name}
                onClick={() => onColorChange(color.hex)}
                className={`
                  relative flex flex-col items-center gap-1 p-2 rounded-xl
                  transition-all duration-200
                  ${isSelected ? 'bg-gray-100 scale-110' : 'hover:bg-gray-50'}
                `}
              >
                <div
                  className={`
                    w-10 h-10 rounded-full transition-all duration-200
                    ${isSelected ? 'ring-4 ring-offset-2 ring-gray-300' : ''}
                  `}
                  style={{ backgroundColor: color.hex }}
                />
                <span className="text-xs text-gray-600">{color.emotion}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          情绪强度：{Math.round(intensity * 100)}%
        </label>
        <input
          type="range"
          min={MIN_INTENSITY}
          max={MAX_INTENSITY}
          step={0.1}
          value={intensity}
          onChange={(e) => onIntensityChange(parseFloat(e.target.value))}
          className="w-full h-2 rounded-lg appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(to right, ${selectedColor}33, ${selectedColor})`,
          }}
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>轻微</span>
          <span>强烈</span>
        </div>
      </div>

      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
        <div
          className="w-12 h-12 rounded-xl"
          style={{ backgroundColor: selectedColor, opacity: intensity }}
        />
        <div>
          <p className="text-sm font-medium text-gray-700">
            {EMOTION_COLORS.find(c => c.hex === selectedColor)?.emotion || '未知'}
          </p>
          <p className="text-xs text-gray-500">
            颜色预览（含强度效果）
          </p>
        </div>
      </div>
    </div>
  );
};

export default ColorPicker;
