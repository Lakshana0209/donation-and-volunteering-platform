import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { authAPI, tokenStore, type AuthUser } from '../services/api';

interface MongoAuthContextValue {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: { fullName: string; email: string; password: string; role: string }) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (data: Partial<AuthUser>) => Promise<void>;
  hasRole: (...roles: string[]) => boolean;
}

const MongoAuthContext = createContext<MongoAuthContextValue>({
  user: null, token: null, loading: true, isAuthenticated: false,
  login: async () => {}, register: async () => {}, logout: async () => {},
  updateUser: async () => {}, hasRole: () => false,
});

export function MongoAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(() => tokenStore.get());
  const [loading, setLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    const stored = tokenStore.get();
    if (!stored) { setLoading(false); return; }

    authAPI.getMe()
      .then(({ user: u }) => { setUser(u); setToken(tokenStore.get()); })
      .catch(async () => {
        // Try silent refresh via httpOnly cookie
        try {
          const res = await fetch('/api/auth/refresh', { method: 'POST', credentials: 'include' });
          if (res.ok) {
            const data = await res.json();
            tokenStore.set(data.token);
            setToken(data.token);
            setUser(data.user);
          } else {
            tokenStore.clear();
            setToken(null);
          }
        } catch {
          tokenStore.clear();
          setToken(null);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const login = async (email: string, password: string) => {
    const { token: t, user: u } = await authAPI.login({ email, password });
    tokenStore.set(t);
    setToken(t);
    setUser(u);
  };

  const register = async (data: { fullName: string; email: string; password: string; role: string }) => {
    const { token: t, user: u } = await authAPI.register(data);
    tokenStore.set(t);
    setToken(t);
    setUser(u);
  };

  const logout = async () => {
    try { await authAPI.logout(); } catch { /* ignore */ }
    tokenStore.clear();
    setToken(null);
    setUser(null);
  };

  const updateUser = async (data: Partial<AuthUser>) => {
    const { user: u } = await authAPI.updateMe(data);
    setUser(u);
  };

  const hasRole = (...roles: string[]) => !!user && roles.includes(user.role);

  return (
    <MongoAuthContext.Provider value={{
      user, token, loading,
      isAuthenticated: !!token && !!user,
      login, register, logout, updateUser, hasRole,
    }}>
      {children}
    </MongoAuthContext.Provider>
  );
}

export function useMongoAuth() {
  return useContext(MongoAuthContext);
}
