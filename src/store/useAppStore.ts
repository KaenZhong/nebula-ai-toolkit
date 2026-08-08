import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { ToolType, GenerationStatus, GenerationRecord } from '@/types';

interface AppState {
  currentTool: ToolType;
  currentSubOption: string;
  inputText: string;
  outputText: string;
  status: GenerationStatus;
  history: GenerationRecord[];
  
  setCurrentTool: (tool: ToolType) => void;
  setCurrentSubOption: (option: string) => void;
  setInputText: (text: string) => void;
  setOutputText: (text: string) => void;
  setStatus: (status: GenerationStatus) => void;
  appendOutput: (chunk: string) => void;
  addRecord: (record: GenerationRecord) => void;
  clearHistory: () => void;
  deleteRecord: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentTool: 'writing',
      currentSubOption: '文章写作',
      inputText: '',
      outputText: '',
      status: 'idle',
      history: [],

      setCurrentTool: (tool) => set({ currentTool: tool, outputText: '', status: 'idle' }),
      setCurrentSubOption: (option) => set({ currentSubOption: option, outputText: '', status: 'idle' }),
      setInputText: (text) => set({ inputText: text }),
      setOutputText: (text) => set({ outputText: text }),
      setStatus: (status) => set({ status }),
      appendOutput: (chunk) => set((state) => ({ outputText: state.outputText + chunk })),
      
      addRecord: (record) => set((state) => ({
        history: [record, ...state.history].slice(0, 20),
      })),
      
      clearHistory: () => set({ history: [] }),
      
      deleteRecord: (id) => set((state) => ({
        history: state.history.filter((r) => r.id !== id),
      })),
    }),
    {
      name: 'nebula-ai-storage',
      partialize: (state) => ({ history: state.history }),
    }
  )
);
