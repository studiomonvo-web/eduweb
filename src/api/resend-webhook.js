// Penerima webhook Resend (Cloudflare Worker / Pages Function).
// Dipanggil Resend untuk event email (email.sent, email.delivered,
// email.delivery_delayed, email.bounced, email.complained, email.opened,
// email.clicked, email.failed, ...).
//
// Signature diverifikasi dengan standar Svix (header svix-id,
// svix-timestamp, svix-signature) memakai env RESEND_WEBHOOK_SECRET
// (nilai "whsec_..." dari Resend / hasil scripts/resend-webhook.mjs).
export async function onRequest(context) {
  const req = context.request;
  const env = context.env || {};
  const secret = env.RESEND_WEBHOOK_SECRET;

  if (req.method === 'GET') {
    return json({ ok: true, service: 'resend-webhook', configured: !!secret });
  }
  if (req.method !== 'POST') return json({ ok: false, error: 'method not allowed' }, 405);
  if (!secret) return json({ ok: false, error: 'webhook secret not configured' }, 500);

  const payload = await req.text();
  const id = req.headers.get('svix-id') || '';
  const timestamp = req.headers.get('svix-timestamp') || '';
  const signature = req.headers.get('svix-signature') || '';
  const check = await verifySvix(secret, id, timestamp, signature, payload);
  if (!check.ok) return json({ ok: false, error: check.error }, check.status || 400);

  let body;
  try { body = JSON.parse(payload); } catch { return json({ ok: false, error: 'invalid json' }, 400); }

  const event = summarize(body, id);
  console.log('[resend-webhook]', JSON.stringify(event));
  return json({ ok: true, type: event.type || null });
}

/* Verifikasi manual signature Svix (tanpa dependensi):
   signed content = id + "." + timestamp + "." + payload
   HMAC-SHA256 dengan key = base64 decode dari secret setelah "whsec_". */
async function verifySvix(secret, id, timestamp, sigHeader, payload) {
  if (!id || !timestamp || !sigHeader) return { ok: false, error: 'missing signature headers', status: 400 };
  const ts = Number(timestamp);
  if (!isFinite(ts) || Math.abs(Date.now() / 1000 - ts) > 300) {
    return { ok: false, error: 'timestamp outside tolerance', status: 400 };
  }
  let keyBytes;
  try {
    const raw = String(secret).trim().replace(/^whsec_/, '');
    const bin = atob(raw);
    keyBytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) keyBytes[i] = bin.charCodeAt(i);
  } catch {
    return { ok: false, error: 'invalid webhook secret', status: 500 };
  }
  const data = new TextEncoder().encode(id + '.' + timestamp + '.' + payload);
  const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, data));
  let expected = '';
  for (let i = 0; i < mac.length; i++) expected += String.fromCharCode(mac[i]);
  expected = btoa(expected);

  const offered = String(sigHeader).split(/\s+/).map(s => s.trim()).filter(Boolean);
  let matched = false;
  for (const part of offered) {
    const idx = part.indexOf(',');
    const ver = idx >= 0 ? part.slice(0, idx) : '';
    const sig = idx >= 0 ? part.slice(idx + 1) : '';
    if (ver !== 'v1' || !sig) continue;
    if (timingSafeEqual(sig, expected)) { matched = true; break; }
  }
  if (!matched) return { ok: false, error: 'invalid signature', status: 401 };
  return { ok: true };
}

function timingSafeEqual(a, b) {
  const x = String(a), y = String(b);
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

function summarize(body, svixId) {
  const d = (body && typeof body === 'object' && body.data) || {};
  const out = {
    type: (body && body.type) || null,
    svix_id: svixId || null,
    email_id: d.email_id || null,
    from: d.from || null,
    to: d.to || null,
    subject: d.subject || null,
    created_at: (body && body.created_at) || d.created_at || null,
  };
  if (d.bounce && typeof d.bounce === 'object') {
    out.bounce = { type: d.bounce.type || null, sub_type: d.bounce.sub_type || null, message: d.bounce.message || null };
  }
  if (d.failed && typeof d.failed === 'object') out.failed = { reason: d.failed.reason || null };
  return out;
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
