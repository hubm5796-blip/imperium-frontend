// TEMPORARY debug route — remove after diagnosing the JWT_SECRET issue.
// Shows exactly what env vars are visible and how they're accessed.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const processEnvKeys = Object.keys(process.env).sort();
  const hasJwtInProcess = 'JWT_SECRET' in process.env;
  const jwtFromProcess = process.env.JWT_SECRET ? `[${process.env.JWT_SECRET.length} chars]` : 'undefined';

  let cfContextEnv: Record<string, string> | null = null;
  let cfContextError: string | null = null;
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare');
    const ctx = getCloudflareContext();
    const env = ctx?.env as Record<string, unknown> | undefined;
    if (env) {
      cfContextEnv = {};
      for (const [k, v] of Object.entries(env)) {
        if (typeof v === 'string') {
          cfContextEnv[k] = `[${v.length} chars]`;
        } else {
          cfContextEnv[k] = String(v);
        }
      }
    }
  } catch (e) {
    cfContextError = e instanceof Error ? e.message : String(e);
  }

  return Response.json({
    processEnv: {
      totalKeys: processEnvKeys.length,
      keys: processEnvKeys,
      JWT_SECRET: hasJwtInProcess ? 'present' : 'absent',
      JWT_SECRET_length: jwtFromProcess,
      BACKEND_URL: process.env.BACKEND_URL ?? 'undefined',
      BOT_API_TOKEN: process.env.BOT_API_TOKEN ? 'present' : 'undefined',
      NODE_VERSION: process.env.NODE_VERSION ?? 'undefined',
    },
    cloudflareContext: {
      available: cfContextEnv !== null,
      error: cfContextError,
      env: cfContextEnv,
    },
  }, { status: 200 });
}
