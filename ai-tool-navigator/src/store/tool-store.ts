import { create } from 'zustand';
import type { AiTool } from '@/data/tools';

interface ToolState {
  tools: AiTool[];
  fetchTools: () => Promise<void>;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const useToolStore = create<ToolState>((set) => ({
  tools: [],
  fetchTools: async () => {
    const response = await fetch('/api/tools');
    const tools = await response.json();
    set({ tools });
  },
  selectedCategory: null,
  setSelectedCategory: (category) => set({ selectedCategory: category }),
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
}));
