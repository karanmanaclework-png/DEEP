import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { LoginCredentials, RoleId, SessionUser } from '../types';
import { mockLogin, mockLogout, mockRegister } from '../services/api';

interface AuthContextValue {
  user: SessionUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<SessionUser>;
  register: (name: string, email: string, role: RoleId) => Promise<SessionUser>;
  logout: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const SESSION_KEY = 'deep_ivdp_session';

interface StoredSession {
  user: SessionUser;
  token: string;
}

function readStoredSession(): StoredSession | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredSession;
  } catch {
    return null;
  }
}

function writeStoredSession(session: StoredSession | null) {
  if (session) {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } else {
    window.localStorage.removeItem(SESSION_KEY);
  }
}

/**
 * AuthProvider wraps the app with a lightweight session layer backed by the
 * mock API (services/api.ts -> mockLogin/mockRegister/mockLogout).
 *
 * To connect a real backend later:
 *  - keep this provider and its hook (useAuth) exactly as-is
 *  - change services/api.ts's mockLogin/mockRegister/mockLogout to call your
 *    real auth endpoints (or set VITE_USE_MOCK_API=false and point
 *    VITE_API_BASE_URL at your API -- the fetch() branches are already there)
 *  - optionally swap localStorage persistence for httpOnly cookies / a
 *    real token refresh flow
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stored = readStoredSession();
    if (stored) {
      setUser(stored.user);
      setToken(stored.token);
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setError(null);
    setIsLoading(true);
    try {
      const result = await mockLogin(credentials);
      setUser(result.user);
      setToken(result.token);
      writeStoredSession(result);
      return result.user;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, role: RoleId) => {
    setError(null);
    setIsLoading(true);
    try {
      const result = await mockRegister(name, email, role);
      setUser(result.user);
      setToken(result.token);
      writeStoredSession(result);
      return result.user;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Registration failed';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    await mockLogout();
    setUser(null);
    setToken(null);
    writeStoredSession(null);
  };

  const clearError = () => setError(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isLoading,
      error,
      login,
      register,
      logout,
      clearError,
    }),
    [user, token, isLoading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
