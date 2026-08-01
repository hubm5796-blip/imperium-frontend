'use client';

/**
 * AdminContext — client-side cache of the current user's admin permissions.
 *
 * The sidebar (DashboardShell) and the admin page both need to know whether
 * the user is staff. Rather than each calling /api/player/permissions
 * independently, this context fetches once after login and shares the result.
 *
 * IMPORTANT: this is a UI affordance only. The real permission check happens
 * server-side in every /api/admin/* route via requireAdmin(). This context
 * just decides what to *show* — it never authorizes an action.
 */

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { useAuth } from '@/context/AuthContext';
import { checkAdminPermissions, NO_ACCESS, type AdminPermissions } from '@/lib/admin';

interface AdminContextValue {
  /** Resolved permissions. Starts as NO_ACCESS until the first load completes. */
  perms: AdminPermissions;
  /** True until the first permissions check resolves. */
  loading: boolean;
  /** Convenience: show the admin entry point at all. */
  canAccessAdmin: boolean;
  /** Re-query the backend (e.g. after a group change). */
  refresh: () => Promise<void>;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [perms, setPerms] = useState<AdminPermissions>(NO_ACCESS);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    const result = await checkAdminPermissions();
    setPerms(result);
    setLoading(false);
  }, []);

  useEffect(() => {
    // Only check once we know the user is logged in.
    if (authLoading) return;
    if (!user) {
      setPerms(NO_ACCESS);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    checkAdminPermissions()
      .then((result) => {
        if (!cancelled) {
          setPerms(result);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPerms(NO_ACCESS);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [user, authLoading]);

  const value: AdminContextValue = {
    perms,
    loading,
    canAccessAdmin: perms.isAdmin || perms.isMod || perms.isHelper,
    refresh,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin(): AdminContextValue {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return ctx;
}
