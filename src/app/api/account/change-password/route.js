export async function POST(request) {
  return Response.json(
    { error: 'Passwords managed by Discord. Change password in your Discord account settings.' },
    { status: 403 }
  );
}
