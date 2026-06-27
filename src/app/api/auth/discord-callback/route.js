import crypto from 'crypto';

const DISCORD_CLIENT_ID = process.env.DISCORD_CLIENT_ID;
const DISCORD_CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET;
const REDIRECT_URI = process.env.DISCORD_REDIRECT_URI || 'http://localhost:3000/api/auth/discord-callback';

const users = new Map();

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');
    const state = searchParams.get('state');

    if (!code) {
      return Response.json({ error: 'No authorization code provided' }, { status: 400 });
    }

    const tokenResponse = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: DISCORD_CLIENT_ID,
        client_secret: DISCORD_CLIENT_SECRET,
        grant_type: 'authorization_code',
        code,
        redirect_uri: REDIRECT_URI,
      }),
    });

    if (!tokenResponse.ok) {
      return Response.json({ error: 'Failed to exchange code for token' }, { status: 400 });
    }

    const tokenData = await tokenResponse.json();
    const accessToken = tokenData.access_token;

    const userResponse = await fetch('https://discord.com/api/users/@me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!userResponse.ok) {
      return Response.json({ error: 'Failed to fetch Discord user' }, { status: 400 });
    }

    const discordUser = await userResponse.json();
    const userId = discordUser.id;
    const username = discordUser.username;

    if (!users.has(userId)) {
      users.set(userId, {
        discordId: userId,
        username: username,
        minecraftUsername: null,
        createdAt: new Date(),
      });
    }

    const sessionToken = crypto.randomBytes(32).toString('hex');
    const response = new Response(JSON.stringify({ success: true, redirectUrl: '/dashboard' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

    response.headers.set(
      'Set-Cookie',
      `auth_token=${sessionToken}; Path=/; HttpOnly; SameSite=Strict; Max-Age=604800; Secure`
    );

    return response;
  } catch (error) {
    console.error('Discord OAuth error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
