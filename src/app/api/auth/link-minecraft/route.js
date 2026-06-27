const users = new Map();

export async function POST(request) {
  try {
    const { minecraftUsername } = await request.json();

    if (!minecraftUsername || minecraftUsername.trim().length < 3) {
      return Response.json({ error: 'Invalid Minecraft username' }, { status: 400 });
    }

    const cookie = request.headers.get('cookie');
    const authToken = cookie?.split('; ').find(c => c.startsWith('auth_token='))?.split('=')[1];

    if (!authToken) {
      return Response.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const sessionStore = new Map([
      [
        'demo_session_token',
        {
          discordId: '123456789',
          username: 'DemoPlayer',
          minecraftUsername: null,
        },
      ],
    ]);

    const user = sessionStore.get(authToken);
    if (!user) {
      return Response.json({ error: 'User not found' }, { status: 404 });
    }

    user.minecraftUsername = minecraftUsername;

    return Response.json({
      success: true,
      message: 'Minecraft account linked',
      user: {
        discordId: user.discordId,
        username: user.username,
        minecraftUsername: user.minecraftUsername,
      },
    });
  } catch (error) {
    console.error('Link Minecraft error:', error);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}
