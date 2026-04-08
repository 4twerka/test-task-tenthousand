import { create } from 'zustand';

interface FeedbackState {
  errorMessage: string | null;
  setErrorMessage: (message: string | null) => void;
}

export const useFeedbackStore = create<FeedbackState>((set) => ({
  errorMessage: null,
  setErrorMessage: (message) => set({ errorMessage: message }),
}));
