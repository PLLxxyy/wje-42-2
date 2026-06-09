import React, { useState, useRef, useEffect } from 'react';
import { Download, X, Calendar, Share2 } from 'lucide-react';
import { useMoodStore } from '@/hooks/useMoodStore';
import {
  generateYearlyExportData,
  exportToImage,
  downloadImage,
  generateExportFileName,
  exportRecordsAsJson,
  type YearlyExportData,
} from '@/utils/exportUtils';
import { adjustColorIntensity, getEmotionByColor } from '@/utils/colorUtils';
import { MONTH_NAMES, EMOTION_COLORS } from '@/constants';

interface ExportPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const ExportPanel: React.FC<ExportPanelProps> = ({ isOpen, onClose }) => {
  const records = useMoodStore((state) => state.records);
  const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const exportRef = useRef<HTMLDivElement>(null);

  const exportData: YearlyExportData | null = React.useMemo(() => {
    if (!isOpen) return null;
    return generateYearlyExportData(records, selectedYear);
  }, [records, selectedYear, isOpen]);

  const availableYears = React.useMemo(() => {
    const years = new Set<number>();
    records.forEach((r) => {
      years.add(new Date(r.date).getFullYear());
    });
    const currentYear = new Date().getFullYear();
    years.add(currentYear);
    return Array.from(years).sort((a, b) => b - a);
  }, [records]);

  useEffect(() => {
    setPreviewUrl(null);
  }, [selectedYear]);

  const handleGenerate = async () => {
    if (!exportRef.current || !exportData) return;

    setIsGenerating(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 100));
      const dataUrl = await exportToImage(exportRef.current, 2);
      setPreviewUrl(dataUrl);
    } catch (error) {
      console.error('生成图片失败:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!previewUrl) return;
    downloadImage(previewUrl, generateExportFileName(selectedYear));
  };

  const handleExportJson = () => {
    exportRecordsAsJson(records);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-float-in shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-display text-gray-800">导出年度心情长图</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gray-400" />
              <label className="text-sm font-medium text-gray-700">选择年份：</label>
            </div>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="px-4 py-2 bg-gray-50 rounded-xl border-2 border-transparent focus:border-indigo-300 focus:outline-none"
            >
              {availableYears.map((year) => (
                <option key={year} value={year}>
                  {year} 年
                </option>
              ))}
            </select>

            <button
              onClick={handleGenerate}
              disabled={isGenerating || !exportData}
              className="
                flex items-center gap-2 px-6 py-2 rounded-xl
                bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium
                hover:shadow-lg hover:scale-105 transition-all
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              <Share2 className="w-4 h-4" />
              {isGenerating ? '生成中...' : '生成图片'}
            </button>

            <button
              onClick={handleExportJson}
              className="
                px-4 py-2 rounded-xl text-sm
                bg-gray-100 text-gray-600
                hover:bg-gray-200 transition-colors
              "
            >
              导出JSON备份
            </button>
          </div>

          {exportData && (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-indigo-600">
                      {exportData.totalRecords}
                    </p>
                    <p className="text-sm text-gray-500">总记录数</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-600">
                      {Math.round((exportData.totalRecords / 365) * 100)}%
                    </p>
                    <p className="text-sm text-gray-500">年度完成率</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-orange-600">
                      {exportData.monthlyData.filter(m => m.records.length > 0).length}
                    </p>
                    <p className="text-sm text-gray-500">有记录月份</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-purple-600">
                      {Object.entries(exportData.colorDistribution).sort((a, b) => b[1] - a[1])[0]?.[0] || '-'}
                    </p>
                    <p className="text-sm text-gray-500">年度主情绪</p>
                  </div>
                </div>
              </div>

              {previewUrl && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-700">预览图</p>
                    <button
                      onClick={handleDownload}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500 text-white text-sm font-medium hover:bg-green-600 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      下载图片
                    </button>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-gray-200 max-h-96 overflow-y-auto">
                    <img
                      src={previewUrl}
                      alt="年度心情长图预览"
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              )}

              <div className="border-t border-gray-200 pt-4">
                <p className="text-sm font-medium text-gray-700 mb-3">图片内容预览（实际导出内容）</p>
                <div
                  ref={exportRef}
                  className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-8 rounded-xl"
                  style={{ width: '800px' }}
                >
                  <div className="text-center mb-8">
                    <h1 className="text-4xl font-display text-gray-800 mb-2">
                      {selectedYear} 年心情色谱
                    </h1>
                    <p className="text-gray-500">
                      共记录 {exportData.totalRecords} 天 · 用色彩记录生活的温度
                    </p>
                  </div>

                  <div className="grid grid-cols-4 gap-4 mb-8">
                    {Object.entries(exportData.colorDistribution).map(([emotion, count]) => {
                      const color = EMOTION_COLORS.find(c => c.emotion === emotion);
                      return (
                        <div
                          key={emotion}
                          className="bg-white/80 rounded-xl p-4 text-center"
                        >
                          <div
                            className="w-8 h-8 rounded-full mx-auto mb-2"
                            style={{ backgroundColor: color?.hex || '#ccc' }}
                          />
                          <p className="text-xl font-bold text-gray-800">{count}</p>
                          <p className="text-xs text-gray-500">{emotion}</p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="space-y-4 mb-8">
                    {exportData.monthlyData.map((monthData) => (
                      <div key={monthData.month} className="bg-white/60 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-display text-gray-800">
                            {MONTH_NAMES[monthData.month]}
                          </h3>
                          <span className="text-sm text-gray-500">
                            {monthData.records.length} 天 · 主情绪: {monthData.dominantEmotion}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {Array.from({ length: 31 }, (_, i) => {
                            const dayRecord = monthData.records.find(
                              (r) => new Date(r.date).getDate() === i + 1
                            );
                            return (
                              <div
                                key={i}
                                className="w-5 h-5 rounded"
                                style={{
                                  backgroundColor: dayRecord
                                    ? adjustColorIntensity(dayRecord.color, dayRecord.intensity)
                                    : 'rgba(200, 200, 200, 0.2)',
                                }}
                                title={dayRecord ? dayRecord.text : ''}
                              />
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {exportData.topRecords.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="font-display text-gray-800 text-center">年度精选记录</h3>
                      {exportData.topRecords.slice(0, 3).map((record, index) => (
                        <div
                          key={record.date}
                          className="bg-white/80 rounded-xl p-4"
                          style={{
                            borderLeft: `4px solid ${record.color}`,
                          }}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm text-gray-500">{record.date}</span>
                            <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: record.color + '33', color: record.color }}>
                              {getEmotionByColor(record.color)}
                            </span>
                          </div>
                          <p className="text-gray-700">"{record.text}"</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-8 pt-6 border-t border-gray-200/50 text-center">
                    <p className="text-sm text-gray-400">
                      由情绪日记生成 · {new Date().toLocaleDateString('zh-CN')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExportPanel;
