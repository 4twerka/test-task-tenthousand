import { create } from 'zustand';

export type TodoFilterStatus = 'all' | 'active' | 'completed';

interface FilterState {
  searchQuery: string;
  status: TodoFilterStatus;
  setSearchQuery: (query: string) => void;
  setStatus: (status: TodoFilterStatus) => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  searchQuery: '',
  status: 'all',
  setSearchQuery: (query) => set({ searchQuery: query }),
  setStatus: (status) => set({ status }),
}));
