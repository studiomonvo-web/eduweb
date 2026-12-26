// Kode reveal unik per email: diturunkan deterministik dari HMAC-SHA256
// (secret di env REVEAL_CODE_SECRET + email). Setiap email menghasilkan
// kode berbeda (format EDU-XXXX-XXXX dari alfabet Crockford base32),
// tanpa database — verifikasi cukup hitung ulang. Mendukung jauh
// lebih dari 10.000 user yang berbeda-beda.
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';

export async function deriveRevealCode(secret, email) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(String(secret)),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = new Uint8Array(
    await crypto.subtle.sign('HMAC', key, enc.encode(String(email).trim().toLowerCase()))
  );
  let code = '';
  for (let i = 0; i < 8; i++) code += ALPHABET[sig[i] % 32];
  return 'EDU-' + code.slice(0, 4) + '-' + code.slice(4);
}
