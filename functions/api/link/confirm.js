function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
}

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Invalid JSON' }, 400); }
  const { code, discordId } = body;
  if (!code || !discordId) return json({ error: 'Missing code or discordId' }, 400);

  const stored = env.IMPERIUM_KV ? await env.IMPERIUM_KV.get(`link_code:${code}`) : null;
  if (!stored || stored !== discordId) return json({ error: 'Invalid or expired code' }, 400);

  await env.IMPERIUM_KV.delete(`link_code:${code}`);
  return json({ success: true, message: 'Link code verified.' });
}
