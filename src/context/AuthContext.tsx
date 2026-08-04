'use client';

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch } from '@/lib/api';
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
  /** Exchange an in-game 6-digit code for a session. Throws on invalid/expired codes. */
  loginWithCode: (code: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(false);
  const router = useRouter();

  const fetchUser = useCallback(async () => {
    try {
      // apiFetch throws on any non-2xx (401 = not logged in), so reaching
      // here at all means there's a valid session — /api/auth/me itself
      // already tells us whether the Minecraft account is linked, no
      // second round-trip needed.
      const data = await apiFetch<AuthMeResponse>('/api/auth/me');
      setUser({
        authMethod: data.authMethod,
        discord: data.discord,
        minecraft: data.mcUuid ? { uuid: data.mcUuid, linked: data.mcLinked, username: data.mcUsername ?? undefined } : null,
      });
      setAuthError(false);
    } catch (err) {
      // 401 is the normal "not logged in" case, not an error to surface.
      const status = (err as Error & { status?: number }).status;
      setUser(null);
      setAuthError(status !== undefined && status !== 401);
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
      setAuthError(false);
      router.push('/');
    }
  }, [router]);

  // Discord OAuth lives entirely in the backend (it holds DISCORD_CLIENT_SECRET).
  // Send the browser to the backend's authorize endpoint; after OAuth completes
  // the backend redirects back to /auth/callback?session=<CODE>, which this
  // frontend exchanges for its own session cookie. No Discord secret on the frontend.
  const loginWithDiscord = useCallback(() => {
    if (typeof window !== 'undefined') {
      const backend = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';
      window.location.href = `${backend}/api/auth/discord`;
    }
  }, []);

  /** Exchange an in-game 6-digit code for a session. Throws on invalid/expired codes. */
  const loginWithCode = useCallback(
    async (code: string) => {
      const data = await apiFetch<{ uuid: string; username: string | null; discordId: string | null }>(
        '/api/auth/webcode/verify',
        { method: 'POST', body: JSON.stringify({ code }) },
      );
      // Set the user immediately from what the backend already resolved as
      // part of verifying the code — no need to wait on a second round trip
      // through /api/auth/me just to show the same data a beat later.
      setUser({
        authMethod: 'mc_code',
        discord: data.discordId ? { id: data.discordId, username: '', avatar: null } : null,
        minecraft: { uuid: data.uuid, linked: true, username: data.username ?? undefined },
      });
      setAuthError(false);
      // Still refresh in the background to pick up the fuller Discord profile
      // (avatar, username) if this account happens to also be Discord-linked.
      void fetchUser();
    },
    [fetchUser],
  );

  const value: AuthContextValue = {
    user,
    loading,
    authError,
    // A user is "linked" if:
    // 1. They have a webcode session (MC UUID in JWT directly), OR
    // 2. They have a Discord session AND we resolved their MC UUID, OR
    // 3. They have a Discord session (the Discord login itself proves identity —
    //    the actual MC link can happen later without blocking the dashboard)
    isLinked: Boolean(user?.minecraft?.uuid || user?.discord || user?.authMethod === 'mc_code'),
    refreshUser: fetchUser,
    logout,
    loginWithDiscord,
    loginWithCode,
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
