import { create } from 'zustand';
import type { MoodRecord } from '@/types';
import { STORAGE_KEY } from '@/constants';

interface MoodState {
  records: MoodRecord[];
  currentMonth: Date;
  selectedDate: string | null;
  highlightWord: string | null;
  isLoading: boolean;
  
  addRecord: (record: Omit<MoodRecord, 'createdAt' | 'updatedAt'>) => void;
  updateRecord: (date: string, updates: Partial<MoodRecord>) => void;
  deleteRecord: (date: string) => void;
  getRecordByDate: (date: string) => MoodRecord | undefined;
  setMonth: (date: Date) => void;
  selectDate: (date: string | null) => void;
  setHighlightWord: (word: string | null) => void;
  loadRecords: () => void;
  clearAllRecords: () => void;
}

interface StorageData {
  version: string;
  records: MoodRecord[];
}

function loadFromStorage(): MoodRecord[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    
    const parsed: StorageData = JSON.parse(data);
    if (!parsed.records || !Array.isArray(parsed.records)) {
      return [];
    }
    return parsed.records;
  } catch {
    return [];
  }
}

function saveToStorage(records: MoodRecord[]): void {
  try {
    const data: StorageData = {
      version: '1.0',
      records,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save records:', e);
  }
}

let saveTimeout: ReturnType<typeof setTimeout> | null = null;
function debouncedSave(records: MoodRecord[]): void {
  if (saveTimeout) {
    clearTimeout(saveTimeout);
  }
  saveTimeout = setTimeout(() => {
    saveToStorage(records);
  }, 300);
}

export const useMoodStore = create<MoodState>((set, get) => ({
  records: [],
  currentMonth: new Date(),
  selectedDate: null,
  highlightWord: null,
  isLoading: true,
  
  loadRecords: () => {
    const records = loadFromStorage();
    set({ records, isLoading: false });
  },
  
  addRecord: (record) => {
    const existingIndex = get().records.findIndex(r => r.date === record.date);
    const now = Date.now();
    
    const newRecord: MoodRecord = {
      ...record,
      createdAt: now,
      updatedAt: now,
    };
    
    let newRecords: MoodRecord[];
    if (existingIndex >= 0) {
      newRecords = [...get().records];
      newRecords[existingIndex] = newRecord;
    } else {
      newRecords = [...get().records, newRecord];
    }
    
    set({ records: newRecords });
    debouncedSave(newRecords);
  },
  
  updateRecord: (date, updates) => {
    const newRecords = get().records.map(r => {
      if (r.date === date) {
        return { ...r, ...updates, updatedAt: Date.now() };
      }
      return r;
    });
    
    set({ records: newRecords });
    debouncedSave(newRecords);
  },
  
  deleteRecord: (date) => {
    const newRecords = get().records.filter(r => r.date !== date);
    set({ records: newRecords });
    debouncedSave(newRecords);
  },
  
  getRecordByDate: (date) => {
    return get().records.find(r => r.date === date);
  },
  
  setMonth: (date) => {
    set({ currentMonth: date });
  },
  
  selectDate: (date) => {
    set({ selectedDate: date });
  },
  
  setHighlightWord: (word) => {
    set({ highlightWord: word });
  },
  
  clearAllRecords: () => {
    set({ records: [] });
    localStorage.removeItem(STORAGE_KEY);
  },
}));
