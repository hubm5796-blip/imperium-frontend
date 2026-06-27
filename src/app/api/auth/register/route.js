export async function POST(request) {
  return Response.json(
    { error: 'Registration via Discord OAuth. Use /login instead.' },
    { status: 403 }
  );
}
