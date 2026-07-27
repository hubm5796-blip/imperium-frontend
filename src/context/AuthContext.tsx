'use client';

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch, discordLoginUrl } from '@/lib/api';
import type { AuthMeResponse, User } from '@/lib/types';

interface AuthContextValue {
  /** Logged-in user, or null when unauthenticated. */
  user: User | null;
  /** True while the initial /auth/me check is running. */
  loading: boolean;
  /** True if the last auth check failed (network error, etc). */
  authError: boolean;
  /** Convenience: minecraft account is linked. */
  isLinked: boolean;
  /** Re-fetch the current session from the backend. */
  refreshUser: () => Promise<void>;
  /** End the session on the backend and clear local state. */
  logout: () => Promise<void>;
  /** Begin Discord OAuth by navigating to the backend. */
  loginWithDiscord: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(false);
  const router = useRouter();

  const fetchUser = useCallback(async () => {
    try {
      const data = await apiFetch<AuthMeResponse>('/api/auth/me');
      // The backend returns { discord: null } when unauthenticated; treat
      // a missing discord profile as "logged out" rather than a half-user.
      if (!data || !data.discord) {
        setUser(null);
        setAuthError(false);
      } else {
        setUser({ discord: data.discord, minecraft: data.minecraft ?? null });
        setAuthError(false);
      }
    } catch {
      setUser(null);
      setAuthError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchUser();
  }, [fetchUser]);

  const logout = useCallback(async () => {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // ignore - clear local state regardless
    } finally {
      setUser(null);
      setAuthError(true);
      router.push('/');
    }
  }, [router]);

  const loginWithDiscord = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.location.href = discordLoginUrl();
    }
  }, []);

  const value: AuthContextValue = {
    user,
    loading,
    authError,
    isLinked: Boolean(user?.minecraft?.linked),
    refreshUser: fetchUser,
    logout,
    loginWithDiscord,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
