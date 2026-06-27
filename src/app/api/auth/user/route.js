export async function GET(request) {
  return Response.json(
    { message: 'Use /api/auth/me instead' },
    { status: 301, headers: { Location: '/api/auth/me' } }
  );
}
