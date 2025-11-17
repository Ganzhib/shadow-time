import { create } from 'zustand';

type ThemeState = {
  currentTheme: string;
  setTheme: (name: string) => void;
};

export const useThemeStore = create<ThemeState>((set) => ({
  currentTheme: '晨光暖调',
  setTheme: (name) => set({ currentTheme: name }),
}));

