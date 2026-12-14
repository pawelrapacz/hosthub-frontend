import type { User } from '@/Types/user';
import { createContext, useCallback, useEffect, useState, type ReactNode } from 'react';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/users/me')
      .then(res => (res.ok ? res.json() : null))
      .then(setUser)
      .catch(() => {
        setUser(null);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    }).catch(() => {throw new Error('Nieudane połączenie')});

    if (res.status === 400)
      throw new Error('Brakujący login lub hasło');
    if (res.status === 401)
      throw new Error('Błędny login lub hasło');
    if (!res.ok)
      throw new Error('Nieznany błąd');

    const me = await fetch('/api/users/me');
    if (!me.ok)
      throw new Error('Nie udało się pobrać użytkownika');

    setUser(await me.json());
  }, []);

  const logout = useCallback(async () => {
    const res = await fetch('/api/auth/logout');
    if (!res.ok)
      throw new Error('Nie udało się wylogować')
    
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
