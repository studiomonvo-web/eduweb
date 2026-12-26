// Admin API untuk manajemen kode redeem EduCatch.
// Auth: password via header x-admin-password atau body.password.
// Storage: Cloudflare KV binding REDEEM_KV.
const ADMIN_PASSWORD_DEFAULT = '230298';

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}

function passwordOf(env) { return (env && env.ADMIN_PASSWORD) || ADMIN_PASSWORD_DEFAULT; }

function auth(request, body) {
  const h = request.headers.get('x-admin-password') || '';
  const b = (body && body.password) || '';
  const p = h || b;
  return p === passwordOf(request.env || {});
}

function kv(env) { return env && env.REDEEM_KV; }

function codeKey(code) { return 'code:' + String(code).toUpperCase().trim(); }
function listKey() { return 'codes:list'; }

async function readList(env) {
  const k = kv(env);
  if (!k) return [];
  const raw = await k.get(listKey());
  try { return raw ? JSON.parse(raw) : []; } catch { return []; }
}

async function writeList(env, list) {
  const k = kv(env);
  if (!k) return;
  await k.put(listKey(), JSON.stringify(list));
}

async function readCode(env, code) {
  const k = kv(env);
  if (!k) return null;
  const raw = await k.get(codeKey(code));
  try { return raw ? JSON.parse(raw) : null; } catch { return null; }
}

async function writeCode(env, rec) {
  const k = kv(env);
  if (!k) return;
  await k.put(codeKey(rec.code), JSON.stringify(rec));
}

function genCode() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 8; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return 'EDU-' + out.slice(0, 4) + '-' + out.slice(4);
}

export async function onRequestGet({ request, env }) {
  let body = null;
  try { body = await request.json(); } catch {}
  if (!auth(request, body)) return json({ ok: false, error: 'unauthorized' }, 401);
  if (!kv(env)) return json({ ok: false, error: 'kv not bound' }, 500);
  const list = await readList(env);
  const codes = [];
  for (const c of list) {
    const rec = await readCode(env, c);
    if (rec) codes.push(rec);
  }
  return json({ ok: true, codes });
}

export async function onRequestPost({ request, env }) {
  let body = {};
  try { body = await request.json(); } catch {}
  if (!auth(request, body)) return json({ ok: false, error: 'unauthorized' }, 401);
  if (!kv(env)) return json({ ok: false, error: 'kv not bound' }, 500);

  const url = new URL(request.url);
  const parts = url.pathname.split('/').filter(Boolean); // admin/codes/...
  // /admin/codes  (create) or /admin/codes/:code/:action
  if (parts.length === 2 && parts[1] === 'codes') {
    const code = String(body.code || '').trim().toUpperCase() || genCode();
    const note = String(body.note || '').trim();
    const existing = await readCode(env, code);
    if (existing) return json({ ok: false, error: 'code exists' }, 409);
    const rec = { code, status: 'active', maxIPs: 2, ips: [], note, createdAt: new Date().toISOString() };
    await writeCode(env, rec);
    const list = await readList(env);
    if (!list.includes(code)) { list.push(code); await writeList(env, list); }
    return json({ ok: true, code: rec.code });
  }
  if (parts.length === 4 && parts[1] === 'codes') {
    const code = parts[2];
    const action = parts[3];
    const rec = await readCode(env, code);
    if (!rec) return json({ ok: false, error: 'not found' }, 404);
    if (action === 'use') { rec.status = 'used'; }
    else if (action === 'revoke') { rec.status = 'revoked'; }
    else if (action === 'activate') { rec.status = 'active'; }
    else return json({ ok: false, error: 'unknown action' }, 400);
    rec.updatedAt = new Date().toISOString();
    await writeCode(env, rec);
    return json({ ok: true });
  }
  return json({ ok: false, error: 'not found' }, 404);
}
