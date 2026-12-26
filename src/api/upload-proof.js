import { deriveRevealCode } from './_reveal.js';
// Cloudflare Worker: POST /upload-proof (JSON)
// Body: { email, proof (base64/dataURL gambar), filename, mime }
// Pembeli yang sudah bayar di Trakteer meng-upload screenshot bukti.
// Server meneruskan bukti ke email owner (env OWNER_EMAIL, lampiran) lalu
// mengirim kode reveal unik per email ke pembeli lewat Resend — otomatis,
// begitu bukti terkirim. Env wajib: RESEND_API_KEY, REVEAL_CODE_SECRET.
// OWNER_EMAIL opsional (notifikasi bukti ke owner).
const FROM = 'EduCatch <no-reply@educatch.web.id>';
const MAX_B64 = 7000000; // ~5,25 MB setelah decode

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: 'invalid json' }, 400); }

  const email = String((body && body.email) || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return json({ ok: false, error: 'invalid email' }, 400);
  }
  const mime = String((body && body.mime) || '').toLowerCase();
  if (!/^image\/(png|jpe?g|webp)$/.test(mime)) return json({ ok: false, error: 'proof must be an image' }, 400);
  const b64 = String((body && body.proof) || '').replace(/^data:[^,]*,/, '').replace(/\s+/g, '');
  if (!b64 || b64.length > MAX_B64 || !/^[A-Za-z0-9+/=]+$/.test(b64)) {
    return json({ ok: false, error: 'proof required or too large (max 5MB)' }, 400);
  }

  const key = env && env.RESEND_API_KEY;
  if (!key) return json({ ok: false, error: 'email not configured' }, 500);
  const secret = env && env.REVEAL_CODE_SECRET;
  if (!secret) return json({ ok: false, error: 'reveal secret not configured' }, 500);

  const fname = String((body && body.filename) || 'bukti-trakteer.png').replace(/[^\w.\-]+/g, '_').slice(0, 80) || 'bukti-trakteer.png';
  const send = payload => fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  // 1) Teruskan bukti ke owner (best effort — kegagalan di sini tidak menggagalkan kode pembeli).
  const owner = env && env.OWNER_EMAIL;
  if (owner) {
    try {
      await send({
        from: FROM,
        to: [owner],
        reply_to: email,
        subject: 'Bukti Trakteer baru dari ' + email,
        html: '<p>Bukti pembayaran Trakteer baru masuk dari <b>' + esc(email) + '</b> (terlampir).</p>' +
          '<p>Kode akses sudah dikirim otomatis ke email pembeli. Balas email ini untuk menghubungi pembeli.</p>',
        text: 'Bukti pembayaran Trakteer baru dari ' + email + ' (terlampir). Kode akses sudah dikirim otomatis ke pembeli.',
        attachments: [{ filename: fname, content: b64 }],
      });
    } catch (e) { /* abaikan: lanjut kirim kode ke pembeli */ }
  }

  // 2) Kirim kode reveal unik per email ke pembeli (sama seperti /send-reveal).
  const code = await deriveRevealCode(secret, email);
  const html =
    '<div style="font-family:system-ui,sans-serif;max-width:520px;margin:0 auto;padding:24px;border-radius:18px;background:#bc8750;color:#fff;border:5px solid #6e4a22">' +
    '<h2 style="margin:0 0 8px">Terima kasih sudah traktir!</h2>' +
    '<p style="margin:0 0 14px;font-size:15px">Bukti pembayaranmu sudah kami terima. Ini kode untuk membuka semua level SD, SMP, SMA, dan Edisi Spesial di EduCatch.</p>' +
    '<div style="background:#fff4d6;color:#6e4520;font:900 24px/1.2 system-ui;letter-spacing:2px;text-align:center;padding:16px 12px;border-radius:12px;border:3px solid #6e4520">' + code + '</div>' +
    '<p style="margin:16px 0 0;font-size:14px">Cara pakai: buka EduCatch, pilih menu Spesial (atau level terkunci), tekan "Sudah bayar? Masukkan kode", lalu masukkan email dan kode di atas.</p>' +
    '<p style="margin:10px 0 0;font-size:12px;opacity:.85">Mode Coding tetap gratis selamanya. Jangan bagikan kode ini ke orang lain.</p>' +
    '</div>';

  const res = await send({
    from: FROM,
    to: [email],
    subject: 'Kode buka semua level EduCatch',
    html,
    text: 'Terima kasih sudah traktir! Bukti pembayaranmu sudah kami terima. Kode buka semua level SD/SMP/SMA EduCatch: ' + code,
  });
  if (!res.ok) {
    let detail = '';
    try { detail = await res.text(); } catch (e) {}
    return json({ ok: false, error: 'email failed', detail: detail.slice(0, 300) }, 502);
  }
  return json({ ok: true });
}

export async function onRequestGet() {
  return json({ ok: true, service: 'upload-proof', provider: 'cloudflare-worker' });
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
