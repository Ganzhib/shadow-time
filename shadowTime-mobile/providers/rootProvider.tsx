import { ReactNode } from 'react';
import { ThemeProvider } from './themeProvider';
import { SessionProvider } from './sessionProvider';

type Props = {
  children: ReactNode;
};

export function Providers({ children }: Props) {
  return (
    <SessionProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </SessionProvider>
  );
}

