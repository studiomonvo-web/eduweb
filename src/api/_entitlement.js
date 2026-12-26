// Token entitlement bertanda tangan HMAC-SHA256 untuk akses semua level.
// Payload: { email, source, iat, exp }. Token stateless (tanpa database):
// server menandatangani saat kode valid, lalu memverifikasi ulang di /entitlement.
const enc = new TextEncoder();
const dec = new TextDecoder();
export const ENTITLEMENT_TTL = 60 * 60 * 24 * 730; // ~2 tahun

function b64url(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function unb64url(str) {
  str = String(str).replace(/-/g, '+').replace(/_/g, '/');
  while (str.length % 4) str += '=';
  const bin = atob(str);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function secretOf(env) {
  return (env && (env.ENTITLEMENT_SECRET || env.REVEAL_CODE_SECRET)) || '';
}

async function keyOf(secret) {
  return crypto.subtle.importKey(
    'raw',
    enc.encode(String(secret)),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
}

export function timingSafeEqualStr(a, b) {
  a = String(a); b = String(b);
  let diff = a.length === b.length ? 0 : 1;
  for (let i = 0; i < Math.min(a.length, b.length); i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function signEntitlement(env, { email = '', source = 'email' } = {}) {
  const secret = secretOf(env);
  if (!secret) throw new Error('entitlement secret not configured');
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    email: String(email || '').trim().toLowerCase(),
    source: String(source || 'email'),
    iat: now,
    exp: now + ENTITLEMENT_TTL,
  };
  const body = b64url(enc.encode(JSON.stringify(payload)));
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', await keyOf(secret), enc.encode(body)));
  return { token: body + '.' + b64url(sig), payload };
}

export async function verifyEntitlement(env, token) {
  const secret = secretOf(env);
  if (!secret) return null;
  const parts = String(token || '').split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
  const [body, sigPart] = parts;
  let sig;
  try { sig = unb64url(sigPart); } catch { return null; }
  const expected = new Uint8Array(await crypto.subtle.sign('HMAC', await keyOf(secret), enc.encode(body)));
  if (sig.length !== expected.length) return null;
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= sig[i] ^ expected[i];
  if (diff !== 0) return null;
  let payload;
  try { payload = JSON.parse(dec.decode(unb64url(body))); } catch { return null; }
  if (!payload || typeof payload !== 'object') return null;
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(payload.exp) || payload.exp <= now) return null;
  if (payload.source !== 'test' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(payload.email || ''))) return null;
  return payload;
}
