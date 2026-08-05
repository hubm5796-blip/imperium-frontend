// Edge-compatible JWT (HS256) using the Web Crypto API only.
// No Node.js APIs, no external dependencies. Works on Cloudflare Pages + Workers.

// SECURITY (MASTER-PLAN-V2/01-AUDITS/03 §3): the JWT secret MUST NOT have a
// hardcoded fallback — the previous `|| 'ImperiumMC_SuperSecret_...'` committed a
// live secret to source, allowing anyone to forge session JWTs. Removed; signJWT
// throws if JWT_SECRET is unset (rotate the leaked secret and set it in the env).
//
// On Cloudflare Workers with OpenNext, secrets set in the dashboard arrive as
// Worker env bindings, NOT as process.env. process.env may be undefined or
// incomplete for secrets. getCloudflareContext() is the official way to access
// the request-scoped env (which carries the secrets). Fall back to process.env
// for local dev / Node environments.
async function getJwtSecret(): Promise<string | undefined> {
  // Try process.env first (works in Node dev, and sometimes on Workers)
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
  // On Cloudflare Workers, access the env binding via OpenNext's context
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    const ctx = getCloudflareContext();
    const env = ctx?.env as Record<string, string> | undefined;
    if (env?.JWT_SECRET) return env.JWT_SECRET;
  } catch {
    // Not in a Workers context (local dev) — process.env was the only option
  }
  return undefined;
}

/** Base64URL-encode without padding. */
function base64url(input: string | ArrayBuffer): string {
  let str: string;
  if (typeof input === 'string') {
    str = btoa(input);
  } else {
    const bytes = new Uint8Array(input);
    str = btoa(String.fromCharCode(...bytes));
  }
  return str.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** Decode a base64url string to a UTF-8 string. */
function base64urlDecode(str: string): string {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/');
  const eq = padded.length % 4 ? '='.repeat(4 - (padded.length % 4)) : '';
  return atob(padded + eq);
}

const encoder = new TextEncoder();

async function getKey(): Promise<CryptoKey> {
  const secret = await getJwtSecret();
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is not set — cannot sign/verify sessions.');
  }
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

/**
 * Two session shapes: a Discord OAuth session (discordId always set), or an
 * in-game 6-digit-code session (mcUuid always set; discordId only present if
 * that Minecraft account happened to already be linked to Discord). Always
 * check `authMethod`, not field presence, when branching.
 */
export interface SessionPayload {
  authMethod: 'discord' | 'mc_code';
  discordId?: string;
  discordUsername?: string;
  /** Discord avatar hash (not a URL) — render via discordAvatarUrl() */
  discordAvatar?: string | null;
  mcUuid?: string;
}

// 400 days — the practical ceiling for a cookie's lifetime (Chrome and the
// current cookie spec both hard-cap Max-Age there; asking for longer just
// gets silently clamped). A session should only end because the user logs
// out or clears cookies, not because of an arbitrary shorter expiry, so this
// is set to the actual maximum rather than something shorter like 7 or 30
// days. Exported so every Set-Cookie header uses the exact same number as
// the JWT's own exp claim — if they drift, the cookie could outlive the
// token's signature validity (or vice versa), and only one of the two
// mismatches is obvious to a user hitting it.
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 400;

/** Sign a session payload into an HS256 JWT valid for `ttlSeconds`. */
export async function signJWT(
  payload: SessionPayload,
  ttlSeconds = SESSION_TTL_SECONDS
): Promise<string> {
  const header = base64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const now = Math.floor(Date.now() / 1000);
  const body = base64url(
    JSON.stringify({ ...payload, iat: now, exp: now + ttlSeconds })
  );
  const data = `${header}.${body}`;
  const key = await getKey();
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
  return `${data}.${base64url(sig)}`;
}

/** Verify a JWT and return its payload, or null if invalid/expired. */
export async function verifyJWT(
  token: string
): Promise<(SessionPayload & { iat: number; exp: number }) | null> {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, body, sig] = parts;
    const data = `${header}.${body}`;
    const key = await getKey();
    const sigBytes = Uint8Array.from(base64urlDecode(sig), (c) =>
      c.charCodeAt(0)
    );
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes,
      encoder.encode(data)
    );
    if (!valid) return null;
    const payload = JSON.parse(base64urlDecode(body)) as SessionPayload & {
      iat: number;
      exp: number;
    };
    if (typeof payload.exp === 'number' && payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

/** Parse a Cookie header into a plain object. */
export function parseCookies(cookieHeader: string): Record<string, string> {
  const cookies: Record<string, string> = {};
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) cookies[k] = decodeURIComponent(v);
  }
  return cookies;
}

export const AUTH_COOKIE = 'auth_token';
