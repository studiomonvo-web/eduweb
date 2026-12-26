// Redeem kode: verifikasi kode aktif, catat IP (maks 2), terbitkan token entitlement.
import { signEntitlement } from './_entitlement.js';

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

function ipOf(request) {
  return request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for') || 'unknown';
}

export async function onRequestPost({ request, env }) {
  let body = {};
  try { body = await request.json(); } catch {}
  const code = String(body.code || '').trim().toUpperCase();
  if (!code) return json({ ok: false, error: 'code required' }, 400);

  const k = env && env.REDEEM_KV;
  if (!k) return json({ ok: false, error: 'kv not bound' }, 500);

  const raw = await k.get('code:' + code);
  if (!raw) return json({ ok: false, error: 'invalid code' }, 404);
  let rec;
  try { rec = JSON.parse(raw); } catch { return json({ ok: false, error: 'corrupt' }, 500); }

  if (rec.status !== 'active') return json({ ok: false, error: 'code not active' }, 403);

  const ip = ipOf(request);
  const ips = Array.isArray(rec.ips) ? rec.ips : [];
  if (!ips.includes(ip)) {
    if (ips.length >= (rec.maxIPs || 2)) return json({ ok: false, error: 'code used by 2 IPs already' }, 403);
    ips.push(ip);
    rec.ips = ips;
    rec.updatedAt = new Date().toISOString();
    await k.put('code:' + code, JSON.stringify(rec));
  }

  const { token, payload } = await signEntitlement(env, { email: '', source: 'redeem' });
  return json({ ok: true, token, exp: payload.exp });
}

export async function onRequestGet() {
  return json({ ok: true, service: 'redeem' });
}
