import { ReactNode, createContext, useContext, useState } from 'react';

type Session = {
  token: string | null;
};

const SessionContext = createContext<Session>({ token: null });

export function SessionProvider({ children }: { children: ReactNode }) {
  const [token] = useState<string | null>(null);

  return <SessionContext.Provider value={{ token }}>{children}</SessionContext.Provider>;
}

export function useSession() {
  return useContext(SessionContext);
}

