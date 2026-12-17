import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface GuideState {
  done: string[];
  toggle: (id: string) => void;
  reset: () => void;
}

export const useGuideStore = create<GuideState>()(
  persist(
    (set) => ({
      done: [],
      toggle: (id) =>
        set((state) => ({
          done: state.done.includes(id)
            ? state.done.filter((x) => x !== id)
            : [...state.done, id],
        })),
      reset: () => set({ done: [] }),
    }),
    { name: 'safardosh-guide-v1' },
  ),
);
