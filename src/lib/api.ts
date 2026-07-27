// Centralized API client for the ImperiumMC backend.
// All authenticated requests send credentials (cookies) so the backend
// session is forwarded transparently.

// When deployed on Cloudflare Pages, the API runs as Pages Functions
// at the same origin (/api/*). In development, use the backend URL.
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (typeof window !== 'undefined' ? '' : 'http://localhost:3001');

// Backend URL for data queries (player profile, balances, etc.)
// This hits the Node backend which has direct SQLite/PostgreSQL access.
export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://imperiummc.net';

/**
 * Fetch wrapper that always includes credentials and returns parsed JSON.
 * Throws on non-2xx responses with the backend's error message when present.
 */
export async function apiFetch<T>(
  path: string,
  init: RequestInit = {}
): Promise<T> {
  const url = path.startsWith('http') ? path : `${API_URL}${path}`;

  const res = await fetch(url, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init.body && !(init.body instanceof FormData)
        ? { 'Content-Type': 'application/json' }
        : {}),
      ...(init.headers || {}),
    },
    credentials: 'include',
  });

  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const message =
      (data && (data.message || data.error)) ||
      `Request to ${path} failed with ${res.status}`;
    const err = new Error(message) as Error & { status: number };
    err.status = res.status;
    throw err;
  }

  return data as T;
}

export function authUrl(path: string): string {
  return `${API_URL}${path}`;
}

/** Discord OAuth entrypoint on the backend. */
export function discordLoginUrl(): string {
  return authUrl('/api/auth/discord');
}

/** Build a Discord CDN avatar URL from a user id + avatar hash. */
export function discordAvatarUrl(
  userId: string,
  avatar: string | null | undefined,
  size = 128
): string | null {
  if (!avatar) return null;
  return `https://cdn.discordapp.com/avatars/${userId}/${avatar}.${avatar.startsWith('a_') ? 'gif' : 'png'}?size=${size}`;
}

/** Format a currency amount with thousands separators. */
export function formatAmount(value: number | undefined | null): string {
  const n = Number(value ?? 0);
  if (!Number.isFinite(n)) return '0';
  return n.toLocaleString('en-US');
}
