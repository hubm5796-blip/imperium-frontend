// Cloudflare Pages Functions — API backend
// This runs on the same domain as the frontend (imperiummc.net/api/*)
// No CORS issues, no separate server needed.

import { jwtVerify, SignJWT } from 'jose';
import { nanoid } from 'nanoid';

// === Config ===
const DISCORD_CLIENT_ID = '1520285608906330293';
const DISCORD_CLIENT_SECRET = '2gNWbRl_gH9n-EMWU_ojRVOpOPdVTLNU';
const DISCORD_REDIRECT_URI = 'https://imperiummc.net/api/auth/callback';
const JWT_SECRET = new TextEncoder().encode('ImperiumMC_SuperSecret_JWT_2026_a8f3k9m2n7p4q1w6');
const COOKIE_NAME = 'auth_token';
const COOKIE_MAX_AGE = 7 * 24 * 60 * 60; // 7 days

// === Helper: JWT ===
async function createToken(payload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .sign(JWT_SECRET);
}

async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload;
  } catch {
    return null;
  }
}

// === Helper: Cookie ===
function parseCookies(request) {
  const cookieHeader = request.headers.get('Cookie') || '';
  const cookies = {};
  for (const cookie of cookieHeader.split(';')) {
    const [key, ...valueParts] = cookie.trim().split('=');
    if (key) cookies[key] = valueParts.join('=');
  }
  return cookies;
}

function setCookieHeaders(token) {
  return {
    'Set-Cookie': `${COOKIE_NAME}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${COOKIE_MAX_AGE}`,
  };
}

function clearCookieHeaders() {
  return {
    'Set-Cookie': `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
  };
}

// === Helper: JSON response ===
function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': 'https://imperiummc.net',
      'Access-Control-Allow-Credentials': 'true',
      ...extraHeaders,
    },
  });
}

// === Discord OAuth2 ===
async function exchangeDiscordCode(code) {
  const body = new URLSearchParams({
    client_id: DISCORD_CLIENT_ID,
    client_secret: DISCORD_CLIENT_SECRET,
    grant_type: 'authorization_code',
    code,
    redirect_uri: DISCORD_REDIRECT_URI,
  });

  const resp = await fetch('https://discord.com/api/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  if (!resp.ok) return null;
  return await resp.json();
}

async function getDiscordUser(accessToken) {
  const resp = await fetch('https://discord.com/api/users/@me', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!resp.ok) return null;
  return await resp.json();
}

// === Main router ===
export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const path = url.pathname.replace('/api/', '');

  // === Auth endpoints ===
  if (path === 'auth/discord') {
    const discordUrl = new URL('https://discord.com/api/oauth2/authorize');
    discordUrl.searchParams.set('client_id', DISCORD_CLIENT_ID);
    discordUrl.searchParams.set('redirect_uri', DISCORD_REDIRECT_URI);
    discordUrl.searchParams.set('response_type', 'code');
    discordUrl.searchParams.set('scope', 'identify');
    return Response.redirect(discordUrl.toString(), 302);
  }

  if (path === 'auth/callback') {
    const code = url.searchParams.get('code');
    if (!code) return json({ error: 'No code provided' }, 400);

    const tokenData = await exchangeDiscordCode(code);
    if (!tokenData) return json({ error: 'Failed to exchange code' }, 400);

    const discordUser = await getDiscordUser(tokenData.access_token);
    if (!discordUser) return json({ error: 'Failed to get Discord user' }, 400);

    const jwt = await createToken({
      discordId: discordUser.id,
      discordUsername: discordUser.username,
      discordAvatar: discordUser.avatar
        ? `https://cdn.discordapp.com/avatars/${discordUser.id}/${discordUser.avatar}.png`
        : `https://cdn.discordapp.com/embed/avatars/${parseInt(discordUser.discriminator || '0') % 5}.png`,
    });

    return new Response(null, {
      status: 302,
      headers: {
        ...setCookieHeaders(jwt),
        Location: '/dashboard',
      },
    });
  }

  if (path === 'auth/me') {
    const cookies = parseCookies(request);
    const token = cookies[COOKIE_NAME];
    if (!token) return json({ discord: null, minecraft: null });

    const payload = await verifyToken(token);
    if (!payload) return json({ discord: null, minecraft: null });

    // Check if linked in KV
    const mcUuid = env.IMPERIUM_KV ? await env.IMPERIUM_KV.get(`discord_link:${payload.discordId}`) : null;

    return json({
      discord: {
        id: payload.discordId,
        username: payload.discordUsername,
        avatar: payload.discordAvatar,
      },
      minecraft: mcUuid ? { uuid: mcUuid, linked: true } : null,
    });
  }

  // === Server status ===
  if (path === 'server/status') {
    // Try to get from KV (updated by the game server or bot)
    const playerCount = env.IMPERIUM_KV ? await env.IMPERIUM_KV.get('server:online_count') : null;
    return json({
      online: playerCount ? parseInt(playerCount) > 0 : false,
      playerCount: playerCount ? parseInt(playerCount) : 0,
      maxPlayers: 200,
      timestamp: Date.now(),
      source: playerCount ? 'kv' : 'unknown',
    });
  }

  // === Leaderboards (static/cached) ===
  if (path.startsWith('leaderboards/')) {
    const type = path.split('/')[1];
    // Return cached leaderboards from KV if available
    const cached = env.IMPERIUM_KV ? await env.IMPERIUM_KV.get(`leaderboard:${type}`, 'json') : null;
    if (cached) return json({ type, entries: cached });
    return json({ type, entries: [], note: 'Leaderboards will populate when the game server syncs data' });
  }

  // === Player data (requires auth) ===
  if (path.startsWith('player/')) {
    const cookies = parseCookies(request);
    const token = cookies[COOKIE_NAME];
    if (!token) return json({ error: 'Unauthorized' }, 401);

    const payload = await verifyToken(token);
    if (!payload) return json({ error: 'Unauthorized' }, 401);

    const mcUuid = env.IMPERIUM_KV ? await env.IMPERIUM_KV.get(`discord_link:${payload.discordId}`) : null;
    if (!mcUuid) return json({ error: 'Account not linked' }, 403);

    // Try to get cached player data from KV
    const playerData = env.IMPERIUM_KV ? await env.IMPERIUM_KV.get(`player:${mcUuid}`, 'json') : null;
    if (playerData) return json(playerData);

    return json({ error: 'Player data not yet synced', uuid: mcUuid }, 404);
  }

  // === Link code generation ===
  if (path === 'link/code') {
    const cookies = parseCookies(request);
    const token = cookies[COOKIE_NAME];
    if (!token) return json({ error: 'Unauthorized' }, 401);

    const payload = await verifyToken(token);
    if (!payload) return json({ error: 'Unauthorized' }, 401);

    const code = nanoid(6).toUpperCase().replace(/[^A-Z2-9]/g, 'X');
    if (env.IMPERIUM_KV) {
      await env.IMPERIUM_KV.put(`link_code:${code}`, payload.discordId, { expirationTtl: 600 });
    }

    return json({
      code,
      expiresIn: 600,
      instructions: 'Run /discord link in-game on the Minecraft server to get your code, then enter it below.',
    });
  }

  return json({ error: 'Not found' }, 404);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const path = url.pathname.replace('/api/', '');

  // === Link confirmation ===
  if (path === 'link/confirm') {
    let body;
    try { body = await request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }

    const { code, discordId } = body;
    if (!code || !discordId) return json({ error: 'Missing code or discordId' }, 400);

    const storedDiscordId = env.IMPERIUM_KV ? await env.IMPERIUM_KV.get(`link_code:${code}`) : null;
    if (!storedDiscordId || storedDiscordId !== discordId) {
      return json({ error: 'Invalid or expired code' }, 400);
    }

    // Consume the code
    await env.IMPERIUM_KV.delete(`link_code:${code}`);
    return json({ success: true, message: 'Link code verified. Complete linking in-game.' });
  }

  // === Logout ===
  if (path === 'auth/logout') {
    return new Response(null, {
      status: 302,
      headers: { ...clearCookieHeaders(), Location: '/' },
    });
  }

  return json({ error: 'Not found' }, 404);
}
