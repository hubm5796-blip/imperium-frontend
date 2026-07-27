import { verifyJWT, parseCookies, AUTH_COOKIE } from '@/lib/jwt';

export const runtime = 'edge';

export async function GET(request: Request) {
  const cookieHeader = request.headers.get('Cookie') || '';
  const cookies = parseCookies(cookieHeader);
  const token = cookies[AUTH_COOKIE];

  if (!token) {
    return Response.json({ discord: null, minecraft: null });
  }

  const payload = await verifyJWT(token);
  if (!payload) {
    return Response.json({ discord: null, minecraft: null });
  }

  return Response.json({
    discord: {
      id: payload.discordId,
      username: payload.discordUsername,
      avatar: payload.discordAvatar,
    },
    minecraft: null,
  });
}
