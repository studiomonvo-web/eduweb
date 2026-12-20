// Kirim kode buka semua level EduCatch lewat Resend.
// Set environment variable di Netlify: RESEND_API_KEY (wajib) dan
// RESEND_FROM (opsional, default: EduCatch <no-reply@educatch.web.id>).
// Kode bisa diubah lewat REVEAL_CODE; harus sama dengan yang dicek di donate.js.
const DEFAULT_CODE = 'EDU-UNLOCK-15';

export default async (req) => {
  if (req.method !== 'POST') return Response.json({ ok: false, error: 'method not allowed' }, { status: 405 });

  let body;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: 'invalid json' }, { status: 400 }); }

  const email = String((body && body.email) || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return Response.json({ ok: false, error: 'invalid email' }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ ok: false, error: 'email not configured' }, { status: 500 });

  const code = process.env.REVEAL_CODE || DEFAULT_CODE;
  const from = process.env.RESEND_FROM || 'EduCatch <no-reply@educatch.web.id>';
  const html =
    '<div style="font-family:system-ui,sans-serif;max-width:520px;margin:0 auto;padding:24px;border-radius:18px;background:#bc8750;color:#fff;border:5px solid #6e4a22">' +
    '<h2 style="margin:0 0 8px">Terima kasih sudah traktir! 🎉</h2>' +
    '<p style="margin:0 0 14px;font-size:15px">Ini kode untuk membuka semua level SD, SMP, dan SMA di EduCatch.</p>' +
    '<div style="background:#fff4d6;color:#6e4520;font:900 24px/1.2 system-ui;letter-spacing:2px;text-align:center;padding:16px 12px;border-radius:12px;border:3px solid #6e4520">' + code + '</div>' +
    '<p style="margin:16px 0 0;font-size:14px">Cara pakai: buka EduCatch, pilih level yang terkunci, lalu masukkan kode di kolom "Sudah bayar? Masukkan kode".</p>' +
    '<p style="margin:10px 0 0;font-size:12px;opacity:.85">Mode Coding tetap gratis selamanya. Jangan bagikan kode ini ke orang lain.</p>' +
    '</div>';

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [email],
      subject: 'Kode buka semua level EduCatch',
      html,
      text: 'Terima kasih sudah traktir! Kode buka semua level SD/SMP/SMA EduCatch: ' + code,
    }),
  });

  if (!res.ok) {
    console.error('[resend]', res.status, await res.text());
    return Response.json({ ok: false, error: 'email failed' }, { status: 502 });
  }
  return Response.json({ ok: true });
};
