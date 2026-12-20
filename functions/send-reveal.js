// Cloudflare Pages Function: /send-reveal
// Kirim kode buka semua level EduCatch lewat Resend (domain educatch.web.id).
// Key diambil dari environment variable Cloudflare Pages: RESEND_API_KEY.
const DEFAULT_CODE = 'EDU-UNLOCK-15';
const FROM = 'EduCatch <no-reply@educatch.web.id>';

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: 'invalid json' }, 400); }

  const email = String((body && body.email) || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return json({ ok: false, error: 'invalid email' }, 400);
  }

  const key = env && env.RESEND_API_KEY;
  if (!key) return json({ ok: false, error: 'email not configured' }, 500);
  const code = (env && env.REVEAL_CODE) || DEFAULT_CODE;
  const html =
    '<div style="font-family:system-ui,sans-serif;max-width:520px;margin:0 auto;padding:24px;border-radius:18px;background:#bc8750;color:#fff;border:5px solid #6e4a22">' +
    '<h2 style="margin:0 0 8px">Terima kasih sudah traktir! 🎉</h2>' +
    '<p style="margin:0 0 14px;font-size:15px">Ini kode untuk membuka semua level SD, SMP, dan SMA di EduCatch.</p>' +
    '<div style="background:#fff4d6;color:#6e4520;font:900 24px/1.2 system-ui;letter-spacing:2px;text-align:center;padding:16px 12px;border-radius:12px;border:3px solid #6e4520">' + code + '</div>' +
    '<p style="margin:16px 0 0;font-size:14px">Cara pakai: buka EduCatch, pilih level yang terkunci, lalu masukkan kode di kolom "Sudah terima kode dari email".</p>' +
    '<p style="margin:10px 0 0;font-size:12px;opacity:.85">Mode Coding tetap gratis selamanya. Jangan bagikan kode ini ke orang lain.</p>' +
    '</div>';

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM,
      to: [email],
      subject: 'Kode buka semua level EduCatch',
      html,
      text: 'Terima kasih sudah traktir! Kode buka semua level SD/SMP/SMA EduCatch: ' + code,
    }),
  });

  if (!res.ok) {
    let detail = '';
    try { detail = await res.text(); } catch (e) {}
    return json({ ok: false, error: 'email failed', detail: detail.slice(0, 300) }, 502);
  }
  return json({ ok: true });
}

export async function onRequestGet() {
  return json({ ok: true, service: 'send-reveal', provider: 'cloudflare-pages' });
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
