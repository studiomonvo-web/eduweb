// Penerima webhook Trakteer (Cloudflare Pages Function).
// Token WAJIB dari env TRAKTEER_WEBHOOK_TOKEN — jangan pernah hardcode
// token/API key di repo publik. Daftarkan endpoint ini di dashboard
// Trakteer (Integrasi > Webhook) sebagai:
//   https://<domain-cloudflare>/trakteer-webhook?token=<TOKEN>
// Payload Trakteer berisi: supporter_name, supporter_message, unit,
// quantity, price, net_amount, transaction_id, created_at
// (bisa terbungkus { data: {...} } atau flat).
export async function onRequest(context) {
  const req = context.request;
  const env = context.env || {};
  const token = env.TRAKTEER_WEBHOOK_TOKEN;

  if (req.method === 'GET') {
    return json({ ok: true, service: 'trakteer-webhook', configured: !!token });
  }
  if (req.method !== 'POST') return json({ ok: false, error: 'method not allowed' }, 405);

  if (!token) return json({ ok: false, error: 'webhook token not configured' }, 500);

  const url = new URL(req.url);
  const offered =
    url.searchParams.get('token') ||
    req.headers.get('x-trakteer-token') ||
    (req.headers.get('authorization') || '').replace(/^Bearer\s*/i, '');
  if (!offered || offered.length !== token.length || offered !== token) {
    return json({ ok: false, error: 'invalid token' }, 401);
  }

  let body;
  try { body = JSON.parse(await req.text()); } catch { return json({ ok: false, error: 'invalid json' }, 400); }

  const d = (body && typeof body === 'object' && body.data) || body || {};
  const picked = {
    transaction_id: body.transaction_id || d.transaction_id || null,
    created_at: body.created_at || d.created_at || null,
    supporter_name: d.supporter_name ?? null,
    supporter_message: d.supporter_message ?? null,
    unit: d.unit ?? null,
    quantity: d.quantity ?? null,
    price: d.price ?? null,
    net_amount: d.net_amount ?? body.net_amount ?? null,
  };
  console.log('[trakteer]', JSON.stringify(picked));
  return json({ ok: true });
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
