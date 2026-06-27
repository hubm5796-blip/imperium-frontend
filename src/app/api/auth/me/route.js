const users = new Map();

export async function GET(request) {
  try {
    const cookie = request.headers.get('cookie');
    if (!cookie) return Response.json({ user: null });

    const authToken = cookie.split('; ').find(c => c.startsWith('auth_token='))?.split('=')[1];
    if (!authToken) return Response.json({ user: null });

    const sessionStore = new Map([
      [
        'demo_session_token',
        {
          discordId: '123456789',
          username: 'DemoPlayer',
          minecraftUsername: 'DemoMC',
        },
      ],
    ]);

    const user = sessionStore.get(authToken);
    if (!user) return Response.json({ user: null });

    return Response.json({
      user: {
        discordId: user.discordId,
        username: user.username,
        minecraftUsername: user.minecraftUsername,
      },
    });
  } catch (error) {
    console.error('Auth check error:', error);
    return Response.json({ user: null });
  }
}
