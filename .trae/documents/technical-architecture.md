## 1. 架构设计

```mermaid
graph TD
    A["浏览器层"] --> B["React 应用层"]
    B --> C["状态管理层 (Zustand)"]
    C --> D["本地存储层 (localStorage)"]
    B --> E["组件层"]
    E --> E1["HeatMap 热力图"]
    E --> E2["WordCloud 词云"]
    E --> E3["RecordModal 记录弹窗"]
    E --> E4["RandomReview 随机回顾"]
    E --> E5["ExportPanel 导出面板"]
    B --> F["工具函数层"]
    F --> F1["dateUtils 日期处理"]
    F --> F2["colorUtils 色彩处理"]
    F --> F3["textUtils 文本处理"]
    F --> F4["exportUtils 导出工具"]
    B --> G["自定义 Hooks"]
    G --> G1["useMoodStore 情绪数据"]
    G --> G2["useWordCloud 词云计算"]
    G --> G3["useHeatMap 热力图数据"]
```

## 2. 技术选型

### 2.1 核心技术栈
| 技术 | 版本 | 用途 |
|------|------|------|
| React | 18.x | 前端框架 |
| TypeScript | 5.x | 类型安全 |
| Vite | 5.x | 构建工具 |
| Tailwind CSS | 3.x | 样式框架 |
| Zustand | 4.x | 状态管理 |
| react-router-dom | 6.x | 路由管理 |
| lucide-react | 0.x | 图标库 |
| html2canvas | 1.x | 图片导出 |

### 2.2 项目初始化
- 使用 `vite-init` 脚手架
- 模板：`react-ts`（纯前端，无后端）
- 包管理器：优先 pnpm，否则 npm

## 3. 目录结构

```
wje-42/
├── .trae/
│   └── documents/
│       ├── prd.md
│       └── technical-architecture.md
├── src/
│   ├── components/           # UI 组件
│   │   ├── HeatMap/         # 热力图组件
│   │   │   ├── HeatMap.tsx
│   │   │   └── HeatCell.tsx
│   │   ├── WordCloud/       # 词云组件
│   │   │   └── WordCloud.tsx
│   │   ├── RecordModal/     # 记录弹窗
│   │   │   ├── RecordModal.tsx
│   │   │   ├── ColorPicker.tsx
│   │   │   └── DatePicker.tsx
│   │   ├── RandomReview/    # 随机回顾
│   │   │   └── RandomReview.tsx
│   │   ├── ExportPanel/     # 导出面板
│   │   │   └── ExportPanel.tsx
│   │   └── Layout/          # 布局组件
│   │       ├── Header.tsx
│   │       └── MonthNav.tsx
│   ├── hooks/               # 自定义 Hooks
│   │   ├── useMoodStore.ts
│   │   ├── useWordCloud.ts
│   │   └── useHeatMap.ts
│   ├── utils/               # 工具函数
│   │   ├── dateUtils.ts
│   │   ├── colorUtils.ts
│   │   ├── textUtils.ts
│   │   └── exportUtils.ts
│   ├── types/               # 类型定义
│   │   └── index.ts
│   ├── constants/           # 常量配置
│   │   └── index.ts
│   ├── pages/               # 页面
│   │   └── Home.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── vite.config.ts           # Vite 配置（支持端口配置）
├── tailwind.config.js
├── tsconfig.json
├── package.json
└── .env.example             # 环境变量示例（端口配置）
```

## 4. 数据模型

### 4.1 实体定义

```mermaid
erDiagram
    MOOD_RECORD {
        string date PK "YYYY-MM-DD 日期主键"
        string color "情绪颜色HEX值"
        number intensity "情绪强度 0.2-1.0"
        string text "心情文字（≤100字）"
        number createdAt "创建时间戳"
        number updatedAt "更新时间戳"
    }
```

### 4.2 TypeScript 类型定义

```typescript
// src/types/index.ts
export interface MoodRecord {
  date: string;           // YYYY-MM-DD
  color: string;          // HEX color
  intensity: number;      // 0.2 - 1.0
  text: string;           // max 100 chars
  createdAt: number;
  updatedAt: number;
}

export interface WordCloudItem {
  word: string;
  count: number;
  size: number;           // 12 - 48px
  color: string;
}

export interface HeatMapCell {
  date: string;
  day: number;
  inMonth: boolean;
  record?: MoodRecord;
  isToday: boolean;
  isHighlighted: boolean;
}

export interface EmotionColor {
  name: string;
  hex: string;
  emotion: string;
}
```

### 4.3 本地存储 Schema

```typescript
// localStorage key
const STORAGE_KEY = 'mood_diary_records';

// 存储格式
interface StorageData {
  version: string;
  records: MoodRecord[];
  exportedAt?: number;
}
```

## 5. 核心模块设计

### 5.1 状态管理 (Zustand)

```typescript
// src/hooks/useMoodStore.ts
interface MoodState {
  records: MoodRecord[];
  currentMonth: Date;
  selectedDate: string | null;
  highlightWord: string | null;
  
  // actions
  addRecord: (record: Omit<MoodRecord, 'createdAt' | 'updatedAt'>) => void;
  updateRecord: (date: string, updates: Partial<MoodRecord>) => void;
  deleteRecord: (date: string) => void;
  getRecordByDate: (date: string) => MoodRecord | undefined;
  setMonth: (date: Date) => void;
  selectDate: (date: string | null) => void;
  setHighlightWord: (word: string | null) => void;
  loadRecords: () => void;
}
```

### 5.2 热力图模块

```typescript
// src/hooks/useHeatMap.ts
interface UseHeatMapReturn {
  cells: HeatMapCell[][];        // 6行 x 7列
  weekDays: string[];            // 周一至周日
  monthStats: {
    totalDays: number;
    recordedDays: number;
    dominantEmotion: string;
  };
}
```

### 5.3 词云模块

```typescript
// src/hooks/useWordCloud.ts
interface UseWordCloudReturn {
  words: WordCloudItem[];
  topWords: WordCloudItem[];
  filterByWord: (word: string) => MoodRecord[];
}
```

### 5.4 工具函数

| 函数名 | 文件 | 功能 |
|--------|------|------|
| `formatDate(date: Date): string` | dateUtils.ts | 格式化为 YYYY-MM-DD |
| `getDaysInMonth(year: number, month: number): number` | dateUtils.ts | 获取月份天数 |
| `getFirstDayOfMonth(year: number, month: number): number` | dateUtils.ts | 获取月初星期几 |
| `generateHeatMapCells(year: number, month: number, records: MoodRecord[])` | dateUtils.ts | 生成热力图格子数据 |
| `adjustColorIntensity(hex: string, intensity: number): string` | colorUtils.ts | 根据强度调整颜色透明度 |
| `getEmotionColors(): EmotionColor[]` | colorUtils.ts | 获取7种情绪色 |
| `extractWords(texts: string[]): WordCloudItem[]` | textUtils.ts | 分词并统计词频 |
| `segmentChinese(text: string): string[]` | textUtils.ts | 简易中文分词 |
| `exportToImage(element: HTMLElement): Promise<string>` | exportUtils.ts | 导出为图片 |
| `generateYearlyExportData(year: number)` | exportUtils.ts | 生成年度导出数据 |

## 6. 常量配置

```typescript
// src/constants/index.ts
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
```

## 7. 路由定义

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | Home | 主页面，包含热力图、词云、操作区 |
| `/export/:year` | Export | 年度导出预览页面 |

## 8. 端口配置

### 8.1 Vite 配置

```typescript
// vite.config.ts
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const port = parseInt(env.VITE_PORT || '5173', 10);
  
  return {
    plugins: [react()],
    server: {
      port,
      host: true,
    },
  };
});
```

### 8.2 环境变量

```bash
# .env.example
VITE_PORT=5173
```

## 9. 组件职责划分

| 组件 | 职责 | 不负责 |
|------|------|--------|
| `HeatMap` | 渲染月度热力图、处理日期点击 | 不处理数据存储，通过 props 接收数据 |
| `HeatCell` | 单个日期格子的渲染和交互 | 不计算热力图布局 |
| `WordCloud` | 渲染词云、处理词汇点击 | 不计算词频，通过 props 接收 |
| `RecordModal` | 记录表单、颜色选择、日期选择 | 不直接操作 store，通过回调 |
| `ColorPicker` | 7种颜色选择、强度调节 | 不处理保存逻辑 |
| `RandomReview` | 随机选择、翻牌动画 | 不管理记录列表 |
| `ExportPanel` | 长图生成、预览、下载 | 不处理原始数据计算 |
| `Header` | 月份导航、标题展示 | 不处理业务逻辑 |

## 10. 性能优化

1. **词云计算**：使用 useMemo 缓存，记录变化时才重新计算
2. **热力图渲染**：使用 React.memo 优化 HeatCell 重渲染
3. **本地存储**：防抖保存，避免频繁写入 localStorage
4. **图片导出**：使用 html2canvas 的 scale 参数优化清晰度
5. **状态订阅**：使用 Zustand 的 selector 避免不必要的重渲染
