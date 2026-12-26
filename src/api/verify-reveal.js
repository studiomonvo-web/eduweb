// Verifikasi kode reveal per email (Cloudflare Worker).
// Client mengirim {email, code}; server menghitung ulang kode unik email itu
// (functions/_reveal.js) lalu membandingkannya. Kode uji coba (default
// 20261224, bisa diubah lewat env TEST_UNLOCK_CODE) divalidasi di server,
// bukan di bundle client. Sukses -> token entitlement bertanda tangan HMAC.
import { deriveRevealCode } from './_reveal.js';
import { signEntitlement, timingSafeEqualStr } from './_entitlement.js';

const DEFAULT_TEST_CODE = '20261224';
const normCode = v => String(v || '').trim().toUpperCase().replace(/\s+/g, '').replace(/[^0-9A-Z]/g, '');

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: 'invalid json' }, 400); }

  const email = String((body && body.email) || '').trim();
  const raw = normCode(body && body.code);
  const codeDigits = raw.replace(/^EDU/, '');

  // Kode uji coba: dicek lebih dulu agar tetap berlaku tanpa email (QA: 2026-1224).
  const testCode = normCode((env && env.TEST_UNLOCK_CODE) || DEFAULT_TEST_CODE).replace(/^EDU/, '');
  if (codeDigits && testCode && timingSafeEqualStr(codeDigits, testCode)) {
    const secret = env && (env.ENTITLEMENT_SECRET || env.REVEAL_CODE_SECRET);
    if (!secret) return json({ ok: false, error: 'reveal secret not configured' }, 500);
    const { token, payload } = await signEntitlement(env, { email, source: 'test' });
    return json({ ok: true, token, email: payload.email, source: 'test', exp: payload.exp });
  }

  if (!email) return json({ ok: false, error: 'email required' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return json({ ok: false, error: 'invalid email' }, 400);
  }
  if (!raw) return json({ ok: false, error: 'code required' }, 400);

  const secret = env && env.REVEAL_CODE_SECRET;
  if (!secret) return json({ ok: false, error: 'reveal secret not configured' }, 500);

  const expected = normCode(await deriveRevealCode(secret, email));
  if (!timingSafeEqualStr(raw, expected)) return json({ ok: false, error: 'invalid code' }, 401);

  const { token, payload } = await signEntitlement(env, { email, source: 'email' });
  return json({ ok: true, token, email: payload.email, source: 'email', exp: payload.exp });
}

export async function onRequestGet() {
  return json({ ok: true, service: 'verify-reveal', provider: 'cloudflare-worker', entitlement: true });
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
