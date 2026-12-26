// EduCatch payment/claim backend (Instabox deploy).
// Endpoint: /send-reveal, /verify-reveal, /upload-proof, /trakteer-webhook, /health.
// Env (boleh dari file .env di folder yang sama):
//   REVEAL_CODE_SECRET   (wajib) secret HMAC untuk kode per email
//   RESEND_API_KEY       (opsional) kalau ada, kode dikirim lewat email Resend
//   RESEND_FROM          (opsional) default EduCatch <no-reply@educatch.web.id>
//   OWNER_EMAIL          (opsional) email owner penerima bukti upload Trakteer
//   TRAKTEER_WEBHOOK_TOKEN (opsional) token webhook Trakteer
//   PORT                 (opsional) default 8790
// Kalau RESEND_API_KEY belum diisi, /send-reveal mengembalikan kode langsung
// (inline_code) supaya pembeli tetap bisa klaim setelah bayar di Trakteer.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const envFile = path.join(DIR, '.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}
const PORT = Number(process.env.PORT || 8790);
const SECRET = process.env.REVEAL_CODE_SECRET || '';
const RESEND_KEY = process.env.RESEND_API_KEY || '';
const RESEND_FROM = process.env.RESEND_FROM || 'EduCatch <no-reply@educatch.web.id>';
const WEBHOOK_TOKEN = process.env.TRAKTEER_WEBHOOK_TOKEN || '';
const LEDGER = path.join(DIR, 'payments.jsonl');
const CODES_FILE = process.env.BUYER_CODES_FILE || path.join(DIR, 'kode-pembeli.txt');
const USED_FILE = path.join(DIR, 'kode-ip.json');
const MAX_IPS = 2; /* satu kode pembeli maksimal dipakai dari 2 IP berbeda */
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

const json = (res, status, obj) => {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
};
function cors(req) {
  const origin = req.headers.origin || '';
  const ok = /^https:\/\/(www\.)?educatch\.web\.id$/i.test(origin) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
  return {
    'Access-Control-Allow-Origin': ok ? origin : 'https://educatch.web.id',
    'Vary': 'Origin',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Trakteer-Token',
    'Access-Control-Max-Age': '86400',
  };
}
function deriveRevealCode(secret, email) {
  const sig = crypto.createHmac('sha256', String(secret)).update(String(email).trim().toLowerCase()).digest();
  let code = '';
  for (let i = 0; i < 8; i++) code += ALPHABET[sig[i] % 32];
  return 'EDU-' + code.slice(0, 4) + '-' + code.slice(4);
}
const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length <= 254;

/* Daftar 1000 kode pembeli (format EDU-XXXX-XXXX, 8 digit) ada di kode-pembeli.txt
   di folder yang sama dengan server ini. */
function readBuyerCodes() {
  try {
    const set = new Set();
    for (const line of fs.readFileSync(CODES_FILE, 'utf8').split(/\r?\n/)) {
      const m = /^EDU-?(\d{4})-?(\d{4})$/i.exec(line.trim());
      if (m) set.add(m[1] + m[2]);
    }
    return set;
  } catch { return new Set(); }
}
function clientIp(req) {
  const xf = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const ip = xf || String(req.headers['cf-connecting-ip'] || '').trim() || String(req.headers['x-real-ip'] || '').trim() || (req.socket && req.socket.remoteAddress) || 'unknown';
  return ip.replace(/^::ffff:/, '').replace(/^::1$/, '127.0.0.1');
}
function readUsed() { try { return JSON.parse(fs.readFileSync(USED_FILE, 'utf8')) || {}; } catch { return {}; } }
function writeUsed(o) {
  try { fs.writeFileSync(USED_FILE + '.tmp', JSON.stringify(o)); fs.renameSync(USED_FILE + '.tmp', USED_FILE); }
  catch (e) { console.error('[kode-ip]', e.message); }
}

function readBody(req, max = 1e5) {
  return new Promise((resolve) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > max) req.destroy(); });
    req.on('end', () => resolve(data));
  });
}

async function sendReveal(req, res) {
  let body;
  try { body = JSON.parse(await readBody(req)); } catch { return send(res, req, 400, { ok: false, error: 'invalid json' }); }
  const email = String((body && body.email) || '').trim();
  if (!validEmail(email)) return send(res, req, 400, { ok: false, error: 'invalid email' });
  if (!SECRET) return send(res, req, 500, { ok: false, error: 'reveal secret not configured' });
  const code = deriveRevealCode(SECRET, email);

  // Sudah terverifikasi lewat webhook Trakteer (email ada di pesan pembeli)?
  // Tetap kirim kode yang sama; tidak mengubah alur kode per email.
  if (!RESEND_KEY) {
    console.log('[send-reveal] inline code for', email, code);
    return send(res, req, 200, { ok: true, inline_code: code, channel: 'inline' });
  }
  const html =
    '<div style="font-family:system-ui,sans-serif;max-width:520px;margin:0 auto;padding:24px;border-radius:18px;background:#bc8750;color:#fff;border:5px solid #6e4a22">' +
    '<h2 style="margin:0 0 8px">Terima kasih sudah traktir!</h2>' +
    '<p style="margin:0 0 14px;font-size:15px">Ini kode untuk membuka semua level SD, SMP, SMA, dan Edisi Spesial di EduCatch.</p>' +
    '<div style="background:#fff4d6;color:#6e4520;font:900 24px/1.2 system-ui;letter-spacing:2px;text-align:center;padding:16px 12px;border-radius:12px;border:3px solid #6e4520">' + code + '</div>' +
    '<p style="margin:16px 0 0;font-size:14px">Cara pakai: buka EduCatch, pilih menu Spesial (atau level terkunci), tekan "Sudah bayar? Masukkan kode", lalu masukkan email dan kode di atas.</p>' +
    '<p style="margin:10px 0 0;font-size:12px;opacity:.85">Mode Coding tetap gratis selamanya. Jangan bagikan kode ini ke orang lain.</p>' +
    '</div>';
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + RESEND_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: RESEND_FROM, to: [email], subject: 'Kode buka semua level EduCatch', html,
        text: 'Terima kasih sudah traktir! Kode buka semua level SD/SMP/SMA Edisi Spesial EduCatch: ' + code,
      }),
    });
    if (!r.ok) {
      const detail = (await r.text()).slice(0, 300);
      console.error('[resend]', r.status, detail);
      return send(res, req, 502, { ok: false, error: 'email failed' });
    }
  } catch (e) {
    console.error('[resend] err', e && e.message);
    return send(res, req, 502, { ok: false, error: 'email failed' });
  }
  return send(res, req, 200, { ok: true, channel: 'email' });
}

async function verifyReveal(req, res) {
  let body;
  try { body = JSON.parse(await readBody(req)); } catch { return send(res, req, 400, { ok: false, error: 'invalid json' }); }
  const email = String((body && body.email) || '').trim();
  const code = String((body && body.code) || '').trim().toUpperCase().replace(/\s+/g, '');
  if (!code) return send(res, req, 400, { ok: false, error: 'code required' });
  /* 1) Kode pembeli: 8 digit (4+4), mis. EDU-1234-5678. Maksimal 2 IP per kode. */
  const dm = /^(?:EDU-?)?(\d{4})-?(\d{4})$/.exec(code);
  if (dm) {
    const key = dm[1] + dm[2];
    if (readBuyerCodes().has(key)) {
      const ip = clientIp(req);
      const used = readUsed();
      const ips = Array.isArray(used[key]) ? used[key] : (used[key] = []);
      if (!ips.includes(ip)) {
        if (ips.length >= MAX_IPS) return send(res, req, 403, { ok: false, error: 'ip limit' });
        ips.push(ip);
        writeUsed(used);
      }
      return send(res, req, 200, { ok: true });
    }
  }
  /* 2) Kode lama per email (EDU-XXXX-XXXX base32) */
  if (!validEmail(email)) return send(res, req, 400, { ok: false, error: 'invalid email' });
  if (!SECRET) return send(res, req, 500, { ok: false, error: 'reveal secret not configured' });
  const expected = deriveRevealCode(SECRET, email);
  const a = Buffer.from(code), b = Buffer.from(expected);
  const ok = a.length === b.length && crypto.timingSafeEqual(a, b);
  return send(res, req, ok ? 200 : 401, ok ? { ok: true } : { ok: false, error: 'invalid code' });
}

async function uploadProof(req, res) {
  let body;
  try { body = JSON.parse(await readBody(req, 8e6)); } catch { return send(res, req, 400, { ok: false, error: 'invalid json' }); }
  const email = String((body && body.email) || '').trim();
  if (!validEmail(email)) return send(res, req, 400, { ok: false, error: 'invalid email' });
  const mime = String((body && body.mime) || '').toLowerCase();
  if (!/^image\/(png|jpe?g|webp)$/.test(mime)) return send(res, req, 400, { ok: false, error: 'proof must be an image' });
  const b64 = String((body && body.proof) || '').replace(/^data:[^,]*,/, '').replace(/\s+/g, '');
  if (!b64 || b64.length > 7e6 || !/^[A-Za-z0-9+/=]+$/.test(b64)) return send(res, req, 400, { ok: false, error: 'proof required or too large (max 5MB)' });
  if (!SECRET) return send(res, req, 500, { ok: false, error: 'reveal secret not configured' });
  const code = deriveRevealCode(SECRET, email);
  const ext = mime.includes('png') ? 'png' : mime.includes('webp') ? 'webp' : 'jpg';
  const fname = (String((body && body.filename) || 'bukti').replace(/[^\w.\-]+/g, '_').slice(0, 60) || 'bukti') + '.' + ext;
  // Simpan bukti di disk (audit) — best effort.
  try {
    const dir = path.join(DIR, 'proofs');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, Date.now() + '-' + email.replace(/[^\w.\-]+/g, '_') + '-' + fname), Buffer.from(b64, 'base64'));
  } catch (e) { console.error('[proof save]', e.message); }
  // Teruskan bukti ke owner bila dikonfigurasi — best effort, tidak menggagalkan kode pembeli.
  const OWNER_EMAIL = process.env.OWNER_EMAIL || '';
  if (RESEND_KEY && OWNER_EMAIL) {
    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + RESEND_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: RESEND_FROM, to: [OWNER_EMAIL], reply_to: email,
          subject: 'Bukti Trakteer baru dari ' + email,
          html: '<p>Bukti pembayaran Trakteer baru masuk dari <b>' + email.replace(/</g, '&lt;') + '</b> (terlampir).</p><p>Kode akses sudah dikirim otomatis ke email pembeli.</p>',
          attachments: [{ filename: fname, content: b64 }],
        }),
      });
    } catch (e) { console.error('[owner mail]', e && e.message); }
  }
  if (!RESEND_KEY) {
    console.log('[upload-proof] inline code for', email, code);
    return send(res, req, 200, { ok: true, inline_code: code, channel: 'inline' });
  }
  const html =
    '<div style="font-family:system-ui,sans-serif;max-width:520px;margin:0 auto;padding:24px;border-radius:18px;background:#bc8750;color:#fff;border:5px solid #6e4a22">' +
    '<h2 style="margin:0 0 8px">Terima kasih sudah traktir!</h2>' +
    '<p style="margin:0 0 14px;font-size:15px">Bukti pembayaranmu sudah kami terima. Ini kode untuk membuka semua level SD, SMP, SMA, dan Edisi Spesial di EduCatch.</p>' +
    '<div style="background:#fff4d6;color:#6e4520;font:900 24px/1.2 system-ui;letter-spacing:2px;text-align:center;padding:16px 12px;border-radius:12px;border:3px solid #6e4520">' + code + '</div>' +
    '<p style="margin:16px 0 0;font-size:14px">Cara pakai: buka EduCatch, pilih menu Spesial (atau level terkunci), tekan "Sudah bayar? Masukkan kode", lalu masukkan email dan kode di atas.</p>' +
    '<p style="margin:10px 0 0;font-size:12px;opacity:.85">Mode Coding tetap gratis selamanya. Jangan bagikan kode ini ke orang lain.</p>' +
    '</div>';
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + RESEND_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: RESEND_FROM, to: [email], subject: 'Kode buka semua level EduCatch', html,
        text: 'Terima kasih sudah traktir! Bukti pembayaranmu sudah kami terima. Kode buka semua level SD/SMP/SMA Edisi Spesial EduCatch: ' + code,
      }),
    });
    if (!r.ok) {
      const detail = (await r.text()).slice(0, 300);
      console.error('[resend]', r.status, detail);
      return send(res, req, 502, { ok: false, error: 'email failed' });
    }
  } catch (e) {
    console.error('[resend] err', e && e.message);
    return send(res, req, 502, { ok: false, error: 'email failed' });
  }
  return send(res, req, 200, { ok: true, channel: 'email' });
}

async function trakteerWebhook(req, res, url) {
  if (req.method === 'GET') return send(res, req, 200, { ok: true, service: 'trakteer-webhook', configured: !!WEBHOOK_TOKEN });
  if (!WEBHOOK_TOKEN) return send(res, req, 500, { ok: false, error: 'webhook token not configured' });
  const offered = url.searchParams.get('token') || req.headers['x-trakteer-token'] || String(req.headers.authorization || '').replace(/^Bearer\s*/i, '');
  const a = Buffer.from(String(offered)), b = Buffer.from(WEBHOOK_TOKEN);
  if (!offered || a.length !== b.length || !crypto.timingSafeEqual(a, b)) return send(res, req, 401, { ok: false, error: 'invalid token' });
  let body;
  try { body = JSON.parse(await readBody(req)); } catch { return send(res, req, 400, { ok: false, error: 'invalid json' }); }
  const d = (body && typeof body === 'object' && body.data) || body || {};
  const msg = String(d.supporter_message || '');
  const em = /[^\s@]+@[^\s@]+\.[^\s@]+/.exec(msg);
  const picked = {
    at: new Date().toISOString(),
    transaction_id: body.transaction_id || d.transaction_id || null,
    created_at: body.created_at || d.created_at || null,
    supporter_name: d.supporter_name ?? null,
    supporter_message: d.supporter_message ?? null,
    email: em ? em[0].toLowerCase() : null,
    unit: d.unit ?? null,
    quantity: d.quantity ?? null,
    price: d.price ?? null,
    net_amount: d.net_amount ?? body.net_amount ?? null,
  };
  try { fs.appendFileSync(LEDGER, JSON.stringify(picked) + '\n'); } catch (e) { console.error('[ledger]', e.message); }
  console.log('[trakteer]', JSON.stringify(picked));
  return send(res, req, 200, { ok: true });
}

function send(res, req, status, obj) {
  res.writeHead(status, { ...cors(req), 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const p = url.pathname;
  if (req.method === 'OPTIONS') { res.writeHead(204, cors(req)); return res.end(); }
  try {
    if (p === '/health') return send(res, req, 200, { ok: true, service: 'educatch-pay', email: !!RESEND_KEY, webhook: !!WEBHOOK_TOKEN, secret: !!SECRET });
    if (p === '/send-reveal') {
      if (req.method === 'POST') return await sendReveal(req, res);
      if (req.method === 'GET') return send(res, req, 200, { ok: true, service: 'send-reveal', provider: 'instabox' });
      return send(res, req, 405, { ok: false, error: 'method not allowed' });
    }
    if (p === '/verify-reveal') {
      if (req.method === 'POST') return await verifyReveal(req, res);
      if (req.method === 'GET') return send(res, req, 200, { ok: true, service: 'verify-reveal', provider: 'instabox' });
      return send(res, req, 405, { ok: false, error: 'method not allowed' });
    }
    if (p === '/upload-proof') {
      if (req.method === 'POST') return await uploadProof(req, res);
      if (req.method === 'GET') return send(res, req, 200, { ok: true, service: 'upload-proof', provider: 'instabox' });
      return send(res, req, 405, { ok: false, error: 'method not allowed' });
    }
    if (p === '/trakteer-webhook') return await trakteerWebhook(req, res, url);
    return send(res, req, 404, { ok: false, error: 'not found' });
  } catch (e) {
    console.error('[err]', e && e.stack || e);
    return send(res, req, 500, { ok: false, error: 'server error' });
  }
});
server.listen(PORT, '0.0.0.0', () => console.log('educatch-pay listening on ' + PORT));
