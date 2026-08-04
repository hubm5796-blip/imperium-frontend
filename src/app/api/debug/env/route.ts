export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET() {
  const { getCloudflareContext } = await import('@opennextjs/cloudflare');
  const ctx = getCloudflareContext();
  const env = ctx?.env as Record<string, unknown> | undefined;
  const result: Record<string, string> = {};
  if (env) for (const [k, v] of Object.entries(env)) {
    if (typeof v === 'string') result[k] = `[${v.length} chars]`;
    else result[k] = typeof v;
  }
  return Response.json({
    processEnv_JWT_SECRET: process.env.JWT_SECRET ? `[${process.env.JWT_SECRET.length} chars]` : 'absent',
    processEnv_BOT_API_TOKEN: process.env.BOT_API_TOKEN ? 'present' : 'absent',
    processEnv_BACKEND_URL: process.env.BACKEND_URL ?? 'absent',
    cfContext_env: result,
  });
}
