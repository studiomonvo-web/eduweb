#!/usr/bin/env node
/* Kelola webhook Resend dari terminal (setara SDK Resend):
   env: RESEND_API_KEY (wajib, ambil dari Cloudflare/Resend).
   Pemakaian:
     node scripts/resend-webhook.mjs list
     node scripts/resend-webhook.mjs get <webhook_id>
     node scripts/resend-webhook.mjs create --endpoint https://<domain>/resend-webhook [--events email.sent,email.delivered]
     node scripts/resend-webhook.mjs update <webhook_id> [--endpoint URL] [--events a,b] [--status enabled|disabled]
     node scripts/resend-webhook.mjs delete <webhook_id>
     node scripts/resend-webhook.mjs rotate <webhook_id>
     node scripts/resend-webhook.mjs events <webhook_id> [--limit 20] [--after <id>]
     node scripts/resend-webhook.mjs event <webhook_id> <event_id>
     node scripts/resend-webhook.mjs attempts <webhook_id> <event_id> [--limit 20] [--after <id>]
     node scripts/resend-webhook.mjs replay <webhook_id> <event_id>
*/
const BASE = 'https://api.resend.com';
const DEFAULT_EVENTS = ['email.sent', 'email.delivered', 'email.delivery_delayed', 'email.bounced', 'email.complained', 'email.opened', 'email.clicked', 'email.failed'];

const args = process.argv.slice(2);
const cmd = (args[0] || '').toLowerCase();
const pos = [];
const flags = {};
for (let i = 1; i < args.length; i++) {
  const a = args[i];
  if (a.startsWith('--')) {
    const k = a.slice(2);
    const v = args[i + 1] && !args[i + 1].startsWith('--') ? args[++i] : 'true';
    flags[k] = v;
  } else pos.push(a);
}
const key = process.env.RESEND_API_KEY;
if (!key) {
  console.error('RESEND_API_KEY belum di-set. Contoh (Git Bash): RESEND_API_KEY=re_xxx node scripts/resend-webhook.mjs list');
  process.exit(1);
}
const events = () => (flags.events ? String(flags.events).split(',').map(s => s.trim()).filter(Boolean) : null);
const qs = (...pairs) => {
  const p = pairs.filter(([, v]) => v !== undefined && v !== '');
  return p.length ? '?' + p.map(([k, v]) => encodeURIComponent(k) + '=' + encodeURIComponent(v)).join('&') : '';
};
async function api(method, path, body) {
  const headers = { Authorization: 'Bearer ' + key };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const res = await fetch(BASE + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  const text = await res.text();
  let data;
  try { data = text ? JSON.parse(text) : {}; } catch { data = { raw: text }; }
  if (!res.ok) {
    console.error('Gagal (' + res.status + '):', JSON.stringify(data, null, 2));
    process.exit(1);
  }
  return data;
}
function need(v, msg) { if (!v) { console.error(msg); process.exit(1); } }

try {
  let out;
  if (cmd === 'list') {
    out = await api('GET', '/webhooks' + qs(['limit', flags.limit], ['after', flags.after], ['before', flags.before]));
  } else if (cmd === 'get') {
    need(pos[0], 'webhook_id wajib: get <webhook_id>');
    out = await api('GET', '/webhooks/' + encodeURIComponent(pos[0]));
  } else if (cmd === 'create') {
    need(flags.endpoint, 'endpoint wajib: create --endpoint https://<domain>/resend-webhook');
    out = await api('POST', '/webhooks', { endpoint: flags.endpoint, events: events() || DEFAULT_EVENTS });
    if (out && out.signing_secret) {
      console.error('\nSimpan signing_secret ini di Cloudflare sebagai RESEND_WEBHOOK_SECRET:\n' + out.signing_secret + '\n');
    }
  } else if (cmd === 'update') {
    need(pos[0], 'webhook_id wajib: update <webhook_id> [--endpoint ...] [--events ...] [--status enabled|disabled]');
    const body = {};
    if (flags.endpoint) body.endpoint = flags.endpoint;
    if (events()) body.events = events();
    if (flags.status) body.status = flags.status;
    need(Object.keys(body).length, 'Isi minimal satu: --endpoint, --events, atau --status');
    out = await api('PATCH', '/webhooks/' + encodeURIComponent(pos[0]), body);
  } else if (cmd === 'delete' || cmd === 'remove' || cmd === 'rm') {
    need(pos[0], 'webhook_id wajib: delete <webhook_id>');
    out = await api('DELETE', '/webhooks/' + encodeURIComponent(pos[0]));
  } else if (cmd === 'rotate') {
    need(pos[0], 'webhook_id wajib: rotate <webhook_id>');
    out = await api('POST', '/webhooks/' + encodeURIComponent(pos[0]) + '/signing-secret/rotate');
    if (out && out.signing_secret) {
      console.error('\nSigning secret baru (update RESEND_WEBHOOK_SECRET di Cloudflare; secret lama masih berlaku 24 jam):\n' + out.signing_secret + '\n');
    }
  } else if (cmd === 'events') {
    need(pos[0], 'webhook_id wajib: events <webhook_id>');
    out = await api('GET', '/webhooks/' + encodeURIComponent(pos[0]) + '/events' + qs(['limit', flags.limit], ['after', flags.after]));
  } else if (cmd === 'event') {
    need(pos[0] && pos[1], 'wajib: event <webhook_id> <event_id>');
    out = await api('GET', '/webhooks/' + encodeURIComponent(pos[0]) + '/events/' + encodeURIComponent(pos[1]));
  } else if (cmd === 'attempts') {
    need(pos[0] && pos[1], 'wajib: attempts <webhook_id> <event_id>');
    out = await api('GET', '/webhooks/' + encodeURIComponent(pos[0]) + '/events/' + encodeURIComponent(pos[1]) + '/attempts' + qs(['limit', flags.limit], ['after', flags.after]));
  } else if (cmd === 'replay') {
    need(pos[0] && pos[1], 'wajib: replay <webhook_id> <event_id>');
    out = await api('POST', '/webhooks/' + encodeURIComponent(pos[0]) + '/events/' + encodeURIComponent(pos[1]) + '/replay');
  } else {
    console.error('Perintah tidak dikenal. Pilihan: list, get, create, update, delete, rotate, events, event, attempts, replay');
    process.exit(1);
  }
  console.log(JSON.stringify(out, null, 2));
} catch (e) {
  console.error('Error:', e && e.message ? e.message : e);
  process.exit(1);
}
