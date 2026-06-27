export async function POST(request) {
  const response = Response.json({ success: true });
  response.headers.set('Set-Cookie', 'auth_token=; httpOnly; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;');
  return response;
}
