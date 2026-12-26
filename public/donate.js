/* Entitlement: token bertanda tangan HMAC dari server (/verify-reveal).
   Client hanya menyimpan token dan memeriksa masa berlakunya; kode rahasia
   dan kunci tanda tangan tidak ada di bundle client. */
(function () {
  if (window.CWEntitlement) return;
  var KEY = 'catToken';
  function payload() {
    try {
      var t = localStorage.getItem(KEY);
      if (!t) return null;
      var parts = String(t).split('.');
      if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
      var b = parts[0].replace(/-/g, '+').replace(/_/g, '/');
      while (b.length % 4) b += '=';
      var j = JSON.parse(decodeURIComponent(escape(atob(b))));
      if (!j || !isFinite(j.exp) || Number(j.exp) * 1000 <= Date.now()) return null;
      return j;
    } catch (e) { return null; }
  }
  function save(token) {
    try { localStorage.setItem(KEY, String(token || '')); } catch (e) {}
    recheck();
  }
  function clear() { try { localStorage.removeItem(KEY); localStorage.removeItem('catUnlock'); } catch (e) {} }
  /* Verifikasi ulang token ke server saat halaman siap; token palsu/kedaluwarsa dihapus. */
  function recheck() {
    var t = null;
    try { t = localStorage.getItem(KEY); } catch (e) {}
    if (!t || !window.fetch) return;
    fetch('/entitlement', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: t }) })
      .then(function (r) { if (r.status === 401) return r.json().then(function () { clear(); try { window.dispatchEvent(new Event('cw-lock')); } catch (e) {} }); })
      .catch(function () {});
  }
  window.CWEntitlement = { has: function () { return !!payload(); }, payload: payload, save: save, clear: clear, key: KEY };
  try { localStorage.removeItem('catUnlock'); } catch (e) {}
  if (document.readyState === 'complete') recheck(); else addEventListener('load', recheck);
})();
/* Donasi di DALAM web: tombol "trakteer" (glossy merah, tengah atas/bawah menu)
   membuka popup bergaya halaman profil Trakteer vynaworks asli (banner &
   avatar asli dari trakteer.id/vynaworks, kartu putih, tombol merah);
   klik tombol merah membuka halaman Trakteer di tab baru. */
(function () {
  var LINK = 'https://trakteer.id/vynaworks';
  var AUTO_FIRST_MS = 180000;  /* popup otomatis pertama: 3 menit setelah halaman dibuka */
  var AUTO_EVERY_MS = 600000;  /* lalu tiap 10 menit, hanya di menu dan hanya untuk yang belum unlock */
  if (document.getElementById('donateBtn')) return;

  var st = document.createElement('style');
  st.textContent =
    '#donateWrap{position:fixed;inset:0;z-index:9997;display:none;place-items:center;background:rgba(20,12,4,.55);padding:calc(24px + env(safe-area-inset-top,0px)) calc(12px + env(safe-area-inset-right,0px)) calc(12px + env(safe-area-inset-bottom,0px)) calc(12px + env(safe-area-inset-left,0px));box-sizing:border-box}' +
    '#donateWrap.on{display:grid}' +
    '#donateCard{position:relative;width:min(410px,92vw);box-sizing:border-box;padding:0 20px 20px;border-radius:20px;background:#ffffff;border:1px solid #f3e3e3;box-shadow:0 18px 50px rgba(0,0,0,.35);color:#303030;font-family:"Baloo 2",system-ui,sans-serif;text-align:center;animation:donatePop .32s cubic-bezier(.22,1,.36,1) both}' +
    '@keyframes donatePop{from{transform:scale(.92) translateY(12px)}to{transform:none}}' +
    '#donateCard .cover{height:128px;margin:0 -20px;border-radius:20px 20px 0 0;overflow:hidden;background:url(assets/trakteer-banner.png) center 32%/cover no-repeat #ffd9e2}' +
    '#donateCard .prof{display:flex;align-items:center;gap:12px;margin-top:-36px;padding:0 6px;position:relative;z-index:2;text-align:left}' +
    '#donateCard .avatar{width:72px;height:72px;border-radius:22px;border:4px solid #ffffff;box-shadow:0 4px 12px rgba(0,0,0,.18);background:#ffd23f;flex:none;object-fit:cover}' +
    '#donateCard .name{font:900 21px/1.15 "Baloo 2",system-ui,sans-serif;color:#262626}' +
    '#donateCard .handle{color:#8f8f8f;font-weight:700;font-size:13px}' +
    '#donateCard .bio{margin:12px 4px 14px;font-size:14px;line-height:1.5;font-weight:700;color:#454545;text-align:left}' +
    '#donateCard .bigbuy{position:relative;overflow:hidden;display:block;background:linear-gradient(180deg,#ff8a93 0%,#f5384d 42%,#d3152c 100%);border:3px solid #7d0f1c;border-radius:16px;box-shadow:0 5px 0 #7d0f1c,inset 0 3px 0 rgba(255,255,255,.6),inset 0 -9px 12px rgba(110,0,14,.35);color:#fff;text-decoration:none;padding:12px 16px;touch-action:manipulation}' +
    '#donateCard .bigbuy::before{content:"";position:absolute;left:8%;right:8%;top:4px;height:42%;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.08));pointer-events:none}' +
    '#donateCard .bigbuy:active{transform:translateY(2px);box-shadow:0 1px 0 #8f1020}' +
    '#donateCard .bigbuy .bt{position:relative;z-index:1;display:block;font:900 19px/1.2 "Baloo 2",system-ui,sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.28)}' +
    '#donateCard .bigbuy .bs{position:relative;z-index:1;display:block;font-size:12.5px;font-weight:700;color:#fff;opacity:.92}' +
    '#donateCard .note{margin:10px 4px 0;font-size:11.5px;line-height:1.45;color:#9b8f8f;font-weight:600}' +
    '#donateCard .x{position:absolute;right:-14px;top:-14px;width:42px;height:42px;min-width:0!important;min-height:0!important;padding:0!important;display:grid;place-items:center;border-radius:50%;border:2px solid #f0e6e6;background:#ffffff;box-shadow:0 3px 10px rgba(0,0,0,.18)!important;color:#666666;font:900 20px/1 system-ui;cursor:pointer;touch-action:manipulation;z-index:7}' +
    '#donateCard .x:hover{background:#fff0f0}' +
    '@media (max-height:540px){#donateCard .cover{height:100px}#donateCard .avatar{width:60px;height:60px}#donateCard .prof{margin-top:-28px}#donateCard .bio{margin:9px 4px 11px;font-size:13px}}' +
    '#donateCard .share-row{display:flex;gap:8px;margin-top:10px}' +
    '#donateCard .share-btn{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:12px;padding:10px 8px;font:900 13.5px/1.2 "Baloo 2",system-ui,sans-serif;text-decoration:none;cursor:pointer;touch-action:manipulation;border:3px solid #262626}' +
    '#donateCard .share-threads{background:#262626;color:#fff}' +
    '#donateCard .share-threads:active{transform:translateY(2px)}' +
    '#donateCard .share-copy{background:#fffdf4;color:#262626;border-color:#e3d5c8}' +
    '#donateCard .share-copy:active{transform:translateY(2px)}' +
    '#donateCard .share-btn svg{width:17px;height:17px;flex:none}' +
    '@media (prefers-reduced-motion:reduce){#donateCard{animation:none}}';
  document.head.appendChild(st);

  /* Tombol mengambang 'trakteer' dihapus. Popup donasi tetap terbuka lewat menu/jadwal otomatis. */

  var wrap = document.createElement('div');
  wrap.id = 'donateWrap';
  wrap.innerHTML =
    '<div id="donateCard" role="dialog" aria-modal="true" aria-label="Donasi EduCatch">' +
    '<button type="button" class="x" aria-label="Tutup">×</button>' +
    '<div class="cover"></div>' +
    '<div class="prof"><img class="avatar" src="assets/trakteer-profil.png" alt="vyna.works">' +
    '<div><div class="name">vyna.works</div><div class="handle">@vynaworks</div></div></div>' +
    '<p class="bio">Belajar sambil bermain dan juga eksperimen. Traktir 5rb untuk unlock semua level + Edisi Spesial</p>' +
    '<a class="bigbuy" href="' + LINK + '" target="_blank" rel="noopener"><span class="bt">Trakteer Educatch</span><span class="bs">Rp5.000/unit</span></a>' +
    '<div class="share-row">' +
    '<a class="share-btn share-threads" href="#" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>Bagikan ke Threads</a>' +
    '<button type="button" class="share-btn share-copy">Salin link</button>' +
    '</div>' +
    '<p class="note">Pembayaran diproses aman di Trakteer (QRIS / e-wallet / VA) di tab baru.</p>' +
    '</div>';
  document.body.appendChild(wrap);

  function open() {
    wrap.classList.add('on');
    var x = wrap.querySelector('.x');
    if (x) x.focus();
  }
  function close() { wrap.classList.remove('on'); }
  wrap.querySelector('.x').addEventListener('click', close);
  wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
  wrap.querySelector('.bigbuy').addEventListener('click', function () { setTimeout(close, 300); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && wrap.classList.contains('on')) close(); });

  /* Bagikan ke Threads (intent resmi) + salin link */
  function shareText() {
    var site = location.origin + '/';
    return {
      site: site,
      text: 'Belajar sains sambil bermain sama kucing EduCatch: ratusan eksperimen mindful tanpa timer, gratis! Dukung biar terus gratis di Trakteer: ' + LINK + ' — main di sini: ' + site
    };
  }
  var threadsBtn = wrap.querySelector('.share-threads');
  if (threadsBtn) {
    var sh = shareText();
    threadsBtn.href = 'https://www.threads.net/intent/post?text=' + encodeURIComponent(sh.text) + '&url=' + encodeURIComponent(sh.site);
  }
  var copyBtn = wrap.querySelector('.share-copy');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var txt = shareText().text;
    var done = function () {
      var old = copyBtn.textContent;
      copyBtn.textContent = 'Tersalin ✓';
      setTimeout(function () { copyBtn.textContent = old; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done, done);
    } else {
      var ta = document.createElement('textarea');
      ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      ta.remove(); done();
    }
  });

  /* Popup otomatis: pertama AUTO_FIRST_MS, lalu tiap AUTO_EVERY_MS.
     Ditunda (bukan dibatalkan) saat paywall/editor/kartu pelajaran terbuka,
     tab tersembunyi, atau pemain sedang di dalam game (menu belum tampil).
     Berhenti total setelah level dibuka (token entitlement) — yang sudah traktir tidak diganggu. */
  function autoUnlocked() { return !!(window.CWEntitlement && window.CWEntitlement.has()); }
  function autoEligible() {
    if (autoUnlocked()) return false;
    if (wrap.classList.contains('on')) return false;
    var pay = document.getElementById('payWrap');
    if (pay && pay.classList.contains('on')) return false;
    var ed = document.getElementById('ed');
    if (ed && (ed.getAttribute('style') || '').indexOf('flex') >= 0) return false;
    var mn = document.getElementById('mn');
    if (!mn || (mn.getAttribute('style') || '').indexOf('flex') < 0) return false;
    var sheet = document.getElementById('sheet');
    if (sheet && sheet.offsetParent !== null && getComputedStyle(sheet).display !== 'none') return false;
    return true;
  }
  var autoPending = false, autoTimer = null;
  function tryAuto() {
    if (document.hidden) { autoPending = true; return; }
    if (autoEligible()) { autoPending = false; open(); }
    else if (!autoUnlocked()) autoPending = true;
  }
  function scheduleAuto(ms) {
    clearTimeout(autoTimer);
    autoTimer = setTimeout(function () { tryAuto(); scheduleAuto(AUTO_EVERY_MS); }, ms);
  }
  scheduleAuto(AUTO_FIRST_MS);
  setInterval(function () { if (autoPending) tryAuto(); }, 5000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && autoPending) tryAuto(); });
  window.CWDONATE = { open: open, close: close, tryNow: tryAuto, eligible: autoEligible };
})();
/* Paywall: 15 level pertama tiap jenjang SD/SMP/SMA gratis.
   Level ke-16 dst dibuka dengan Trakteer -> kode dikirim ke email lewat Resend.
   Mode Coding (dan Geometri) tetap gratis selamanya. */
(function () {
  if (window.CWPaywall) return;
  var LINK = 'https://trakteer.id/vynaworks';
  /* Backend klaim pembayaran: origin sendiri (Cloudflare Worker di worker.js).
     Fallback /.netlify/functions untuk deployment Netlify. */
  function payPost(path, payload) {
    var body = JSON.stringify(payload);
    var urls = [path, '/.netlify/functions' + path];
    var lastErr = null;
    function attempt(i) {
      if (i >= urls.length) return Promise.reject(lastErr || new Error('network'));
      return fetch(urls[i], { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body })
        .then(function (r) {
          if (r.status === 404 && i + 1 < urls.length) return attempt(i + 1);
          return r.json().catch(function () { return {}; }).then(function (j) { return { r: r, j: j || {} }; });
        })
        .catch(function (e) { lastErr = e; return attempt(i + 1); });
    }
    return attempt(0);
  }

  var st = document.createElement('style');
  /* Gaya sama dengan popup Trakteer (#donateCard): kartu putih, banner & avatar
     asli trakteer.id/vynaworks, tombol merah glossy. */
  st.textContent =
    '#payWrap{position:fixed;inset:0;z-index:9998;display:none;place-items:center;background:rgba(20,12,4,.55);padding:calc(24px + env(safe-area-inset-top,0px)) calc(12px + env(safe-area-inset-right,0px)) calc(12px + env(safe-area-inset-bottom,0px)) calc(12px + env(safe-area-inset-left,0px));box-sizing:border-box}' +
    '#payWrap.on{display:grid}' +
    '#payCard{position:relative;width:min(410px,92vw);max-height:94dvh;overflow:auto;box-sizing:border-box;padding:0 20px 20px;border-radius:20px;background:#ffffff;border:1px solid #f3e3e3;box-shadow:0 18px 50px rgba(0,0,0,.35);color:#303030;font-family:"Baloo 2",system-ui,sans-serif;text-align:center;animation:donatePop .32s cubic-bezier(.22,1,.36,1) both}' +
    '#payCard .cover{height:128px;margin:0 -20px;border-radius:20px 20px 0 0;overflow:hidden;background:url(assets/trakteer-banner.png) center 32%/cover no-repeat #ffd9e2}' +
    '#payCard .prof{display:flex;align-items:center;gap:12px;margin-top:-36px;padding:0 6px;position:relative;z-index:2;text-align:left}' +
    '#payCard .avatar{width:72px;height:72px;border-radius:22px;border:4px solid #ffffff;box-shadow:0 4px 12px rgba(0,0,0,.18);background:#ffd23f;flex:none;object-fit:cover}' +
    '#payCard .name{font:900 21px/1.15 "Baloo 2",system-ui,sans-serif;color:#262626}' +
    '#payCard .handle{color:#8f8f8f;font-weight:700;font-size:13px}' +
    '#payCard .pay-lead{margin:12px 4px 12px;font-size:14px;line-height:1.5;font-weight:700;color:#454545;text-align:left}' +
    '#payCard .pay-lead b{color:#d81e36}' +
    '#payCard .pay-buy{position:relative;overflow:hidden;display:block;margin:0 0 12px;background:linear-gradient(180deg,#ff8a93 0%,#f5384d 42%,#d3152c 100%);border:3px solid #7d0f1c;border-radius:16px;box-shadow:0 5px 0 #7d0f1c,inset 0 3px 0 rgba(255,255,255,.6),inset 0 -9px 12px rgba(110,0,14,.35);color:#fff;text-decoration:none;padding:11px 16px;touch-action:manipulation}' +
    '#payCard .pay-buy::before{content:"";position:absolute;left:8%;right:8%;top:4px;height:42%;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.08));pointer-events:none}' +
    '#payCard .pay-buy:active{transform:translateY(2px);box-shadow:0 1px 0 #8f1020}' +
    '#payCard .pay-buy .bt{position:relative;z-index:1;display:block;font:900 19px/1.2 "Baloo 2",system-ui,sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.28)}' +
    '#payCard .pay-buy .bs{position:relative;z-index:1;display:block;font-size:12.5px;font-weight:700;color:#fff;opacity:.92}' +
    '#payCard .pay-sep{margin:4px 4px 6px;font-size:12.5px;line-height:1.45;color:#6f6666;font-weight:700;text-align:left}' +
    '#payCard input{display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:11px 12px;border-radius:12px;border:2px solid #ecdcdc;background:#fffdf8;color:#303030;font:800 15px "Baloo 2",system-ui,sans-serif;text-align:center;outline:none}' +
    '#payCard input:focus{border-color:#f43f52}' +
    '#payCard input[type=file]{text-align:left;font-size:13px;padding:9px 12px;background:#fff}' +
    '.pay-code-row{display:flex;align-items:center;justify-content:center;gap:6px;margin:8px 0 2px;font:900 17px "Baloo 2",system-ui,sans-serif;color:#6f6666}' +
    '.pay-code-row input{width:86px!important;margin:0!important;padding:10px 6px!important;letter-spacing:4px;text-transform:uppercase;text-align:center}' +
    '.pay-actions{display:flex;gap:8px;margin:6px 0;flex-wrap:wrap}' +
    '.pay-actions>.pay-btn{position:relative;overflow:hidden;flex:1 1 100%;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;margin:0;padding:11px 14px;border-radius:14px;border:3px solid #7d0f1c;background:linear-gradient(180deg,#ff8a93 0%,#f5384d 42%,#d3152c 100%);box-shadow:0 4px 0 #7d0f1c,inset 0 3px 0 rgba(255,255,255,.6),inset 0 -8px 10px rgba(110,0,14,.35);color:#fff;font:900 16px/1.2 "Baloo 2",system-ui,sans-serif;cursor:pointer;touch-action:manipulation;user-select:none;text-shadow:0 2px 0 rgba(0,0,0,.28)}' +
    '.pay-actions>.pay-btn:active{transform:translateY(2px);box-shadow:0 1px 0 #8f1020}' +
    '.pay-actions>.pay-btn[disabled]{opacity:.65;pointer-events:none}' +
    '.pay-actions>.pay-btn.alt{border-color:#e3d5c8;background:#fffdf4;color:#303030;box-shadow:0 3px 0 #e3d5c8;text-shadow:none}' +
    '#payCard .pay-status{min-height:18px;margin:6px 0 0;font-size:12.5px;font-weight:800;color:#b3222f}' +
    '#payCard .note{margin:8px 4px 0;font-size:11.5px;line-height:1.45;color:#9b8f8f;font-weight:600}' +
    '#payCard .x{position:absolute;right:10px;top:10px;width:38px;height:38px;padding:0;display:grid;place-items:center;border-radius:50%;border:2px solid #f0e6e6;background:#ffffff;box-shadow:0 3px 10px rgba(0,0,0,.18);color:#666666;font:900 18px/1 system-ui;cursor:pointer;touch-action:manipulation;z-index:7}' +
    '#payCard .x:hover{background:#fff0f0}' +
    '@media (max-height:540px){#payCard .cover{height:100px}#payCard .avatar{width:60px;height:60px}#payCard .prof{margin-top:-28px}#payCard .pay-lead{margin:8px 4px;font-size:13px}}' +
    '@media (prefers-reduced-motion:reduce){#payCard{animation:none}}';
  document.head.appendChild(st);

  function saveToken(t) { if (window.CWEntitlement) window.CWEntitlement.save(t); }
  var wrap = document.createElement('div');
  wrap.id = 'payWrap';
  wrap.innerHTML =
    '<div id="payCard" role="dialog" aria-modal="true" aria-label="Buka semua level dan Edisi Spesial">' +
    '<button type="button" class="x" aria-label="Tutup">×</button>' +
    '<div class="cover"></div>' +
    '<div class="prof"><img class="avatar" src="assets/trakteer-profil.png" alt="vyna.works"><div><div class="name">vyna.works</div><div class="handle">@vynaworks</div></div></div>' +
    '<p class="pay-lead">Traktir <b>Rp5.000</b> untuk membuka <b>semua level SD, SMP, SMA</b> dan <b>Edisi Spesial</b> selamanya.</p>' +
    '<a class="pay-buy" href="' + LINK + '" target="_blank" rel="noopener"><span class="bt">Trakteer Educatch</span><span class="bs">Rp5.000/unit</span></a>' +
    '<p class="pay-sep">Sudah bayar di Trakteer? Masukkan email, lalu upload bukti pembayaranmu (screenshot). Kode akses dikirim langsung ke email kamu.</p>' +
    '<input class="pay-email" type="email" inputmode="email" autocomplete="email" placeholder="email@kamu.com" aria-label="Email">' +
    '<input class="pay-proof" type="file" accept="image/*" aria-label="Bukti pembayaran Trakteer">' +
    '<div class="pay-actions"><button type="button" class="pay-btn pay-upload">Upload bukti & terima kode</button></div>' +
    '<div class="pay-code-row" role="group" aria-label="Kode buka level (EDU-XXXX-XXXX)"><span>EDU-</span><input class="pay-code-c1" type="text" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="XXXX" aria-label="Kode buka level bagian 1"><span>–</span><input class="pay-code-c2" type="text" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="XXXX" aria-label="Kode buka level bagian 2"></div>' +
    '<div class="pay-actions"><button type="button" class="pay-btn pay-unlock">Buka semua level</button></div>' +
    '<p class="pay-status" aria-live="polite"></p>' +
    '<p class="note">Mode Coding tetap gratis selamanya. Pembayaran diproses aman di Trakteer (QRIS / e-wallet / VA) di tab baru.</p>' +
    '</div>';
  document.body.appendChild(wrap);

  var statusEl = wrap.querySelector('.pay-status');
  function status(t) { statusEl.textContent = t; }
  /* Kode klaim 2 strip x 4 karakter (XXXX-XXXX). Semua kode, termasuk kode uji
     coba, divalidasi di server (/verify-reveal) yang mengembalikan token
     entitlement bertanda tangan HMAC. Tidak ada kode rahasia di bundle client. */
  var c1 = wrap.querySelector('.pay-code-c1'), c2 = wrap.querySelector('.pay-code-c2');
  function cleanCode(v) { return String(v || '').trim().toUpperCase().replace(/[^0-9A-Z]/g, ''); }
  function codeVal() {
    var a = cleanCode(c1.value).slice(0, 4), b = cleanCode(c2.value).slice(0, 4);
    return { a: a, b: b, full: a && b ? ('EDU-' + a + '-' + b) : '' };
  }
  function fillCode(raw) {
    var s = cleanCode(raw).replace(/^EDU/, '');
    if (s.length > 8) s = s.slice(-8);
    c1.value = s.slice(0, 4); c2.value = s.slice(4, 8);
  }
  [c1, c2].forEach(function (inp, idx) {
    inp.addEventListener('input', function () {
      inp.value = cleanCode(inp.value).slice(0, 4);
      if (inp.value.length === 4 && idx === 0) c2.focus();
    });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Backspace' && !inp.value && idx === 1) c1.focus();
    });
    inp.addEventListener('paste', function (e) {
      var t = '';
      try { t = (e.clipboardData || window.clipboardData).getData('text') || ''; } catch (err) {}
      var cc = cleanCode(t);
      if (cc.length > 4) { e.preventDefault(); fillCode(t); }
    });
  });
  function open() { wrap.classList.add('on'); status(''); var e = wrap.querySelector('.pay-email'); if (e) e.focus(); }
  function close() { wrap.classList.remove('on'); }

  wrap.querySelector('.x').addEventListener('click', close);
  wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && wrap.classList.contains('on')) close(); });

  var upBtn = wrap.querySelector('.pay-upload');
  upBtn.addEventListener('click', async function () {
    var email = (wrap.querySelector('.pay-email').value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status('Masukkan email yang benar.'); return; }
    var fileEl = wrap.querySelector('.pay-proof');
    var file = fileEl && fileEl.files && fileEl.files[0];
    if (!file) { status('Upload dulu screenshot bukti pembayaran Trakteer kamu.'); return; }
    if (!/^image\//.test(file.type)) { status('Buktinya harus berupa gambar (screenshot).'); return; }
    if (file.size > 5 * 1024 * 1024) { status('Gambar terlalu besar. Maksimal 5MB.'); return; }
    upBtn.disabled = true;
    status('Mengirim bukti...');
    try {
      var dataUrl = await new Promise(function (res, rej) { var fr = new FileReader(); fr.onload = function () { res(fr.result); }; fr.onerror = rej; fr.readAsDataURL(file); });
      var res = await payPost('/upload-proof', { email: email, proof: dataUrl, filename: file.name, mime: file.type });
      var r = res.r, j = res.j;
      if (!r.ok || !j.ok) throw new Error(j.error || 'gagal');
      if (j.inline_code) {
        fillCode(j.inline_code);
        status('Bukti diterima. Kode kamu siap — membuka semua level...');
        upBtn.disabled = false;
        wrap.querySelector('.pay-unlock').click();
        return;
      }
      status('Bukti diterima! Kode akses sudah dikirim ke ' + email + '. Cek inbox atau folder spam.');
    } catch (e) {
      status('Gagal mengirim bukti. Periksa lagi gambarnya lalu coba lagi.');
    }
    upBtn.disabled = false;
  });

  wrap.querySelector('.pay-unlock').addEventListener('click', async function () {
    var cv = codeVal();
    if (!cv.full) { status('Masukkan kode 8 karakter dulu (4 + 4).'); return; }
    var btn = wrap.querySelector('.pay-unlock');
    btn.disabled = true;
    var email = (wrap.querySelector('.pay-email').value || '').trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status('Format email belum benar.'); btn.disabled = false; return; }
    status('Memeriksa kode...');
    try {
      var res = await payPost('/verify-reveal', { email: email, code: cv.full });
      var r = res.r, j = res.j;
      if (!r.ok || !j.ok || !j.token) throw new Error(j.error || 'invalid');
      saveToken(j.token);
      if (j.source === 'test') status('Kode uji coba diterima — semua level terbuka.');
      close();
      try { window.dispatchEvent(new Event('cw-unlock')); } catch (e) {}
    } catch (e) {
      var msg = String((e && e.message) || '');
      if (msg === 'invalid' || msg === 'invalid code') status('Kode belum benar. Cek lagi kodenya ya.');
      else if (msg === 'email required' || msg === 'invalid email') status('Masukkan email yang dipakai saat membeli, lalu coba lagi.');
      else if (msg === 'ip limit') status('Kode ini sudah dipakai di 2 IP berbeda. Minta kode baru ke penjual.');
      else status('Gagal memeriksa kode. Coba lagi sebentar.');
    }
    btn.disabled = false;
  });

  window.CWPaywall = open;
})();
/* Tombol Reveal Kode: bundar pink di bawah tombol Hapus Cache (#resetBtn),
   gaya sama dengan tombol next pink di peta. Membuka popup paywall yang
   sama untuk kirim kode unik ke email (Resend) lalu klaim kode. */
(function () {
  if (document.getElementById('revealBtn')) return;
  var st = document.createElement('style');
  st.textContent =
    '#revealBtn{position:fixed;right:10px;top:calc(115px + var(--safe-t,0px));z-index:9994;display:none;width:53px;height:53px;min-height:0;padding:0;border-radius:50%;background:linear-gradient(180deg,#ff8fb3,#ff5d8f);border:3px solid #b03a5e;box-shadow:0 4px 0 #b03a5e,inset 0 2px 0 rgba(255,255,255,.5);color:#fff;cursor:pointer;touch-action:manipulation;place-items:center}' +
    'body:has(#mn[style*="flex"]) #revealBtn{display:grid}' +
    'body:has(#ed[style*="flex"]) #revealBtn{display:none!important}' +
    '#revealBtn svg{width:26px;height:26px;display:block}' +
    '#revealBtn:hover{transform:translateY(-2px) scale(1.08)}' +
    '#revealBtn:active{transform:translateY(2px) scale(.92)}';
  document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'revealBtn';
  btn.setAttribute('aria-label', 'Reveal kode unlock');
  btn.title = 'Reveal kode unlock';
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="14.5" r="4.5"/><path d="M11.2 11.3 20 2.5"/><path d="M16 6.5l3 3"/><path d="M13.4 9.1l2.4 2.4"/></svg>';
  document.body.appendChild(btn);
  btn.addEventListener('click', function () {
    if (window.CWPaywall) window.CWPaywall();
    else alert('Fitur reveal kode belum siap. Muat ulang halaman dulu.');
  });
})();
