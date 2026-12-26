// Verifikasi token entitlement yang ditandatangani server (/verify-reveal).
import { verifyEntitlement } from './_entitlement.js';

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: 'invalid json' }, 400); }
  const token = String((body && body.token) || '');
  const payload = await verifyEntitlement(env, token);
  if (!payload) return json({ ok: false, error: 'invalid token' }, 401);
  return json({ ok: true, email: payload.email, exp: payload.exp, iat: payload.iat, source: payload.source });
}

export async function onRequestGet() {
  return json({ ok: true, service: 'entitlement', provider: 'cloudflare-worker' });
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
