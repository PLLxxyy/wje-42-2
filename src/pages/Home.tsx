import React, { useState, useEffect } from 'react';
import { Plus, Shuffle, Download } from 'lucide-react';
import Header from '@/components/Layout/Header';
import MonthNav from '@/components/Layout/MonthNav';
import HeatMap from '@/components/HeatMap/HeatMap';
import WordCloud from '@/components/WordCloud/WordCloud';
import RecordModal from '@/components/RecordModal/RecordModal';
import RandomReview from '@/components/RandomReview/RandomReview';
import ExportPanel from '@/components/ExportPanel/ExportPanel';
import { useMoodStore } from '@/hooks/useMoodStore';
import { getTodayStr } from '@/utils/dateUtils';

const Home: React.FC = () => {
  const loadRecords = useMoodStore((state) => state.loadRecords);
  const isLoading = useMoodStore((state) => state.isLoading);
  const records = useMoodStore((state) => state.records);

  const [showRecordModal, setShowRecordModal] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<string | undefined>(undefined);
  const [showRandomReview, setShowRandomReview] = useState<boolean>(false);
  const [showExportPanel, setShowExportPanel] = useState<boolean>(false);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  const handleDateClick = (date: string) => {
    setSelectedDate(date);
    setShowRecordModal(true);
  };

  const handleAddToday = () => {
    setSelectedDate(getTodayStr());
    setShowRecordModal(true);
  };

  const handleCloseModal = () => {
    setShowRecordModal(false);
    setSelectedDate(undefined);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-soft flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">正在加载...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-soft">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <MonthNav />
            <HeatMap onDateClick={handleDateClick} />
          </div>

          <div className="space-y-6">
            <WordCloud maxWords={30} />

            <div className="bg-white rounded-2xl p-6 shadow-lg animate-float-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-lg font-display text-gray-800 mb-4">快捷操作</h3>
              <div className="space-y-3">
                <button
                  onClick={handleAddToday}
                  className="
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl
                    bg-gradient-to-r from-indigo-500 to-purple-500 text-white
                    hover:shadow-lg hover:scale-[1.02] transition-all
                  "
                >
                  <Plus className="w-5 h-5" />
                  <span className="font-medium">记录今日心情</span>
                </button>

                <button
                  onClick={() => setShowRandomReview(true)}
                  className="
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl
                    bg-gradient-to-r from-orange-400 to-pink-400 text-white
                    hover:shadow-lg hover:scale-[1.02] transition-all
                  "
                >
                  <Shuffle className="w-5 h-5" />
                  <span className="font-medium">随机回顾</span>
                </button>

                <button
                  onClick={() => setShowExportPanel(true)}
                  className="
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl
                    bg-gradient-to-r from-green-400 to-teal-400 text-white
                    hover:shadow-lg hover:scale-[1.02] transition-all
                  "
                >
                  <Download className="w-5 h-5" />
                  <span className="font-medium">导出年度长图</span>
                </button>
              </div>

              {records.length > 0 && (
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-indigo-600">{records.length}</p>
                      <p className="text-xs text-gray-500">总记录数</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-green-600">
                        {new Set(records.map(r => new Date(r.date).getFullYear())).size}
                      </p>
                      <p className="text-xs text-gray-500">记录年数</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-4 py-8 text-center">
        <p className="text-sm text-gray-400">
          💜 情绪日记 · 所有数据保存在你的浏览器本地，隐私安全
        </p>
      </footer>

      <RecordModal
        isOpen={showRecordModal}
        onClose={handleCloseModal}
        initialDate={selectedDate}
      />

      <RandomReview
        isOpen={showRandomReview}
        onClose={() => setShowRandomReview(false)}
      />

      <ExportPanel
        isOpen={showExportPanel}
        onClose={() => setShowExportPanel(false)}
      />
    </div>
  );
};

export default Home;
