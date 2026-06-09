import React, { useState, useEffect } from 'react';
import { X, Calendar } from 'lucide-react';
import ColorPicker from './ColorPicker';
import { useMoodStore } from '@/hooks/useMoodStore';
import { EMOTION_COLORS, MAX_TEXT_LENGTH } from '@/constants';
import { formatDate } from '@/utils/dateUtils';
import { validateText } from '@/utils/textUtils';

interface RecordModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDate?: string;
}

const RecordModal: React.FC<RecordModalProps> = ({ isOpen, onClose, initialDate }) => {
  const addRecord = useMoodStore((state) => state.addRecord);
  const getRecordByDate = useMoodStore((state) => state.getRecordByDate);
  const deleteRecord = useMoodStore((state) => state.deleteRecord);

  const [date, setDate] = useState<string>(formatDate(new Date()));
  const [color, setColor] = useState<string>(EMOTION_COLORS[2].hex);
  const [intensity, setIntensity] = useState<number>(0.8);
  const [text, setText] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);

  useEffect(() => {
    if (initialDate && isOpen) {
      setDate(initialDate);
      const existing = getRecordByDate(initialDate);
      if (existing) {
        setColor(existing.color);
        setIntensity(existing.intensity);
        setText(existing.text);
      } else {
        setColor(EMOTION_COLORS[2].hex);
        setIntensity(0.8);
        setText('');
      }
    }
  }, [initialDate, isOpen, getRecordByDate]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = validateText(text, MAX_TEXT_LENGTH);
    if (!validation.valid) {
      setError(validation.message || '请检查输入');
      return;
    }

    addRecord({
      date,
      color,
      intensity,
      text: text.trim(),
    });

    onClose();
  };

  const handleDelete = () => {
    if (confirm('确定要删除这条记录吗？')) {
      deleteRecord(date);
      onClose();
    }
  };

  const existingRecord = getRecordByDate(date);
  const isEditing = !!existingRecord;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-float-in shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <h2 className="text-xl font-display text-gray-800">
          {isEditing ? '编辑心情记录' : '记录今日心情'}
        </h2>
        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            日期
          </label>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowDatePicker(!showDatePicker)}
              className="w-full flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl border-2 border-transparent focus:border-indigo-300 transition-all"
            >
              <Calendar className="w-5 h-5 text-gray-400" />
              <span className="text-gray-700">{date}</span>
            </button>
            
            {showDatePicker && (
              <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-white rounded-xl shadow-xl border border-gray-100 z-10">
                <input
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    const existing = getRecordByDate(e.target.value);
                    if (existing) {
                      setColor(existing.color);
                      setIntensity(existing.intensity);
                      setText(existing.text);
                    }
                  }}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border-2 border-gray-200 focus:border-indigo-300 focus:outline-none"
                  max={formatDate(new Date())}
                />
                <p className="mt-2 text-xs text-gray-400">支持补录历史日期</p>
              </div>
            )}
          </div>
        </div>

        <ColorPicker
          selectedColor={color}
          intensity={intensity}
          onColorChange={setColor}
          onIntensityChange={setIntensity}
        />

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              写一句话记录此刻的心情
            </label>
            <span className={`text-xs ${text.length > MAX_TEXT_LENGTH ? 'text-red-500' : 'text-gray-400'}`}>
              {text.length}/{MAX_TEXT_LENGTH}
            </span>
          </div>
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError(null);
            }}
            placeholder="今天发生了什么？让你有这样的心情..."
            className="w-full h-32 px-4 py-3 bg-gray-50 rounded-xl border-2 border-transparent focus:border-indigo-300 focus:outline-none resize-none text-gray-700 placeholder-gray-400 transition-all"
            maxLength={MAX_TEXT_LENGTH + 10}
          />
          {error && (
            <p className="mt-2 text-sm text-red-500">{error}</p>
          )}
        </div>

        <div className="flex gap-3 pt-4">
          {isEditing && (
            <button
              type="button"
              onClick={handleDelete}
              className="px-6 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors"
            >
              删除
            </button>
          )}
          <div className="flex-1" />
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-colors"
          >
            取消
          </button>
          <button
            type="submit"
            className="px-8 py-3 rounded-xl text-white font-medium transition-all hover:shadow-lg hover:scale-105"
            style={{ backgroundColor: color }}
          >
            {isEditing ? '保存修改' : '记录心情'}
          </button>
        </div>
      </form>
      </div>
    </div>
  );
};

export default RecordModal;
