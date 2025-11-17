import { ReactNode, createContext, useContext, useMemo, useState } from 'react';

export type Theme = {
  name: string;
  palette: string[];
  intensity: 'off' | 'soft' | 'strong';
};

const defaultTheme: Theme = {
  name: '晨光暖调',
  palette: ['#FFB347', '#FFE29F'],
  intensity: 'soft',
};

const ThemeContext = createContext<{ theme: Theme; setTheme: (theme: Theme) => void }>({
  theme: defaultTheme,
  setTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  const value = useMemo(() => ({ theme, setTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

