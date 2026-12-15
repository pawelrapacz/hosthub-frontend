import api from '@/Core/Api/api';
import ApiError from '@/Core/Api/Types/ApiError';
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
    api.get<User>('/users/me')
      .then(setUser)
      .catch((err) => {
        if (err instanceof ApiError && err.status === 401) // unauthorized
          setUser(null);
        else
          console.error(err);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    await api.post('/auth/login', {username, password});
    await api.get<User>('/users/me').then(setUser);
  }, []);

  const logout = useCallback(async () => {
    await api.get('/auth/logout')
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
