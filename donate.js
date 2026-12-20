/* Donasi di DALAM web: tombol "trakteer" (glossy merah, tengah atas/bawah menu)
   membuka popup berisi kartu profil Trakteer asli (cover, avatar, bio,
   tombol merah) di dalam EduCatch; klik tombol merah membuka halaman
   Trakteer di tab baru. Popup papan kayu, senada popup lain. */
(function () {
  var LINK = 'https://trakteer.id/vynaworks';
  if (document.getElementById('donateBtn')) return;

  var st = document.createElement('style');
  st.textContent =
    '#donateBtn{position:fixed;left:50%;top:calc(98px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:9994;display:none;min-height:44px;padding:.45em 1.15em!important;border-radius:999px!important;font-size:16px!important;touch-action:manipulation;cursor:pointer}' +
    '#donateBtn:active{transform:translateX(-50%) translateY(2px)}' +
    'body:has(#mn[style*="flex"]) #donateBtn{display:inline-flex}' +
    '@media (orientation:landscape){#donateBtn{top:auto;bottom:calc(88px + env(safe-area-inset-bottom,0px))}}' +
    '#donateWrap{position:fixed;inset:0;z-index:9997;display:none;place-items:center;background:rgba(20,12,4,.55);padding:calc(24px + env(safe-area-inset-top,0px)) calc(12px + env(safe-area-inset-right,0px)) calc(12px + env(safe-area-inset-bottom,0px)) calc(12px + env(safe-area-inset-left,0px));box-sizing:border-box}' +
    '#donateWrap.on{display:grid}' +
    '#donateCard{position:relative;width:min(410px,92vw);box-sizing:border-box;padding:0 18px 18px;border-radius:20px;background:repeating-linear-gradient(180deg,rgba(0,0,0,.07) 0 2px,transparent 2px 38px),linear-gradient(180deg,#bc8750,#99682f);border:5px solid #6e4a22;box-shadow:0 8px 0 rgba(80,52,20,.45),0 18px 36px rgba(0,0,0,.3);color:#ffffff;font-family:"Baloo 2",system-ui,sans-serif;text-align:center;animation:donatePop .32s cubic-bezier(.22,1,.36,1) both}' +
    '@keyframes donatePop{from{opacity:0;transform:scale(.92) translateY(12px)}to{opacity:1;transform:none}}' +
    '#donateCard .cover{position:relative;height:112px;margin:0 -18px;border-radius:15px 15px 0 0;overflow:hidden;background:url(assets/peta_landscape_preview.png) center 36%/cover no-repeat #7cc4e8}' +
    '#donateCard .clogo{position:absolute;left:14px;top:30px;height:46px;width:auto;filter:drop-shadow(0 2px 0 rgba(27,80,140,.35))}' +
    '#donateCard .ccat{position:absolute;right:8px;bottom:-4px;height:104px;width:auto}' +
    '#donateCard .prof{display:flex;align-items:center;gap:12px;margin-top:-28px;padding:0 6px;position:relative;z-index:2;text-align:left}' +
    '#donateCard .avatar{width:66px;height:66px;border-radius:18px;border:4px solid #6e4520;box-shadow:0 3px 0 rgba(80,52,20,.5);background:#ffd23f;flex:none}' +
    '#donateCard .name{font:900 21px/1.15 "Baloo 2",system-ui,sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.3)}' +
    '#donateCard .handle{color:#f0dcae;font-weight:700;font-size:13px}' +
    '#donateCard .bio{margin:12px 4px 14px;font-size:14px;line-height:1.5;font-weight:700;color:#ffffff;text-align:left}' +
    '#donateCard .bigbuy{display:block;background:linear-gradient(180deg,#f43f52,#d81e36);border:3px solid #8f1020;border-radius:16px;box-shadow:0 5px 0 #8f1020,inset 0 2px 0 rgba(255,255,255,.45);color:#fff;text-decoration:none;padding:12px 16px;touch-action:manipulation}' +
    '#donateCard .bigbuy:active{transform:translateY(2px);box-shadow:0 1px 0 #8f1020}' +
    '#donateCard .bigbuy .bt{display:block;font:900 19px/1.2 "Baloo 2",system-ui,sans-serif;text-shadow:0 2px 0 rgba(0,0,0,.25)}' +
    '#donateCard .bigbuy .bs{display:block;font-size:12.5px;font-weight:700;opacity:.88}' +
    '#donateCard .note{margin:10px 4px 0;font-size:11.5px;line-height:1.45;color:#e8d3ae;font-weight:600}' +
    '#donateCard .x{position:absolute;right:-14px;top:-14px;width:42px;height:42px;min-width:0!important;min-height:0!important;padding:0!important;display:grid;place-items:center;border-radius:50%;border:3px solid #5d3a1a;background:#8a5a30;box-shadow:0 3px 0 #5d3a1a!important;color:#ffffff;font:900 20px/1 system-ui;cursor:pointer;touch-action:manipulation;z-index:7}' +
    '#donateCard .x:hover{background:#a8743c}' +
    '@media (max-height:540px){#donateCard .cover{height:88px}#donateCard .clogo{height:38px;top:24px}#donateCard .ccat{height:84px}#donateCard .avatar{width:56px;height:56px}#donateCard .bio{margin:9px 4px 11px;font-size:13px}}' +
    '@media (prefers-reduced-motion:reduce){#donateCard{animation:none}}';
  document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'donateBtn';
  btn.className = 'glossy-btn';
  btn.dataset.theme = 'red';
  btn.setAttribute('aria-label', 'Buka donasi');
  btn.innerHTML = '<span class="in">♥ trakteer</span>';
  document.body.appendChild(btn);

  var wrap = document.createElement('div');
  wrap.id = 'donateWrap';
  wrap.innerHTML =
    '<div id="donateCard" role="dialog" aria-modal="true" aria-label="Donasi EduCatch">' +
    '<button type="button" class="x" aria-label="Tutup">×</button>' +
    '<div class="cover"><img class="clogo" src="assets/educatch-logo.png" alt="EduCatch"><img class="ccat" src="assets/Cat_08_Jump_Cheer.png" alt=""></div>' +
    '<div class="prof"><img class="avatar" src="assets/icon_cat.png" alt="vyna.works">' +
    '<div><div class="name">vyna.works</div><div class="handle">@vynaworks</div></div></div>' +
    '<p class="bio">Belajar sambil bermain dan juga eksperimen. Traktir 5rb untuk unlock semua level</p>' +
    '<a class="bigbuy" href="' + LINK + '" target="_blank" rel="noopener"><span class="bt">Trakteer Educatch</span><span class="bs">Rp5.000/unit</span></a>' +
    '<p class="note">Popup ini ada di dalam EduCatch — pembayaran diproses aman di Trakteer (QRIS / e-wallet / VA) di tab baru.</p>' +
    '</div>';
  document.body.appendChild(wrap);

  function open() {
    wrap.classList.add('on');
    var x = wrap.querySelector('.x');
    if (x) x.focus();
  }
  function close() { wrap.classList.remove('on'); }
  btn.addEventListener('click', open);
  wrap.querySelector('.x').addEventListener('click', close);
  wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
  wrap.querySelector('.bigbuy').addEventListener('click', function () { setTimeout(close, 300); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && wrap.classList.contains('on')) close(); });
})();
/* Paywall: 15 level pertama tiap jenjang SD/SMP/SMA gratis.
   Level ke-16 dst dibuka dengan Trakteer -> kode dikirim ke email lewat Resend.
   Mode Coding (dan Geometri) tetap gratis selamanya. */
(function () {
  if (window.CWPaywall) return;
  var CODE = 'EDU-UNLOCK-15';
  var LINK = 'https://trakteer.id/vynaworks';

  var st = document.createElement('style');
  st.textContent =
    '#payWrap{position:fixed;inset:0;z-index:9998;display:none;place-items:center;background:rgba(20,12,4,.58);padding:16px;box-sizing:border-box}' +
    '#payWrap.on{display:grid}' +
    '#payCard{position:relative;width:min(420px,94vw);max-height:94dvh;overflow:auto;box-sizing:border-box;padding:22px 18px 18px;border-radius:20px;background:repeating-linear-gradient(180deg,rgba(0,0,0,.07) 0 2px,transparent 2px 38px),linear-gradient(180deg,#bc8750,#99682f);border:5px solid #6e4a22;box-shadow:0 8px 0 rgba(80,52,20,.45),0 18px 36px rgba(0,0,0,.3);color:#fff;font-family:"Baloo 2",system-ui,sans-serif;text-align:center;animation:donatePop .32s cubic-bezier(.22,1,.36,1) both}' +
    '#payCard h2{margin:0 0 6px;font:900 23px/1.15 "Baloo 2",system-ui,sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.3)}' +
    '#payCard p{margin:6px 0;font-size:14px;line-height:1.45;font-weight:700}' +
    '#payCard .pay-note{font-size:12px;color:#f0dcae;font-weight:600}' +
    '#payCard .pay-buy{display:block;margin:12px 0 10px;background:linear-gradient(180deg,#f43f52,#d81e36);border:3px solid #8f1020;border-radius:16px;box-shadow:0 5px 0 #8f1020,inset 0 2px 0 rgba(255,255,255,.45);color:#fff;text-decoration:none;padding:12px 16px;font:900 19px/1.2 "Baloo 2",system-ui,sans-serif;text-shadow:0 2px 0 rgba(0,0,0,.25);touch-action:manipulation}' +
    '#payCard .pay-buy:active{transform:translateY(2px);box-shadow:0 1px 0 #8f1020}' +
    '#payCard input{display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:11px 12px;border-radius:12px;border:3px solid #6e4520;background:#fff4d6;color:#4a3b36;font:800 15px "Baloo 2",system-ui,sans-serif;text-align:center;outline:none}' +
    '#payCard input:focus{border-color:#ffd23f}' +
    '#payCard .pay-btn{display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:11px 12px;border-radius:999px;border:3px solid #2e7d18;background:#52b52e;box-shadow:0 4px 0 #2e7d18;color:#fff;font:900 16px "Baloo 2",system-ui,sans-serif;cursor:pointer;touch-action:manipulation}' +
    '#payCard .pay-btn.alt{border-color:#6e4520;background:#f7ead0;color:#6e4520;box-shadow:0 4px 0 #6e4520}' +
    '#payCard .pay-btn:active{transform:translateY(2px)}' +
    '#payCard .pay-btn[disabled]{opacity:.65}' +
    '#payCard .pay-status{min-height:18px;margin:6px 0 0;font-size:12.5px;font-weight:800;color:#fff4d6}' +
    '#payCard .x{position:absolute;right:-12px;top:-12px;width:42px;height:42px;padding:0;display:grid;place-items:center;border-radius:50%;border:3px solid #5d3a1a;background:#8a5a30;box-shadow:0 3px 0 #5d3a1a;color:#fff;font:900 20px/1 system-ui;cursor:pointer;touch-action:manipulation}' +
    '#payCard .pay-sep{margin:12px 0 4px;font-size:12px;color:#f0dcae;font-weight:800}';
  document.head.appendChild(st);

  var wrap = document.createElement('div');
  wrap.id = 'payWrap';
  wrap.innerHTML =
    '<div id="payCard" role="dialog" aria-modal="true" aria-label="Buka semua level">' +
    '<button type="button" class="x" aria-label="Tutup">×</button>' +
    '<h2>Buka Semua Level</h2>' +
    '<p>15 level pertama gratis. Traktir <b>Rp5.000</b> untuk membuka semua level <b>SD, SMP, SMA</b> selamanya.</p>' +
    '<a class="pay-buy" href="' + LINK + '" target="_blank" rel="noopener">Trakteer EduCatch</a>' +
    '<p class="pay-note">Sudah bayar? Masukkan email kamu. Kode buka level akan dikirim ke email.</p>' +
    '<input class="pay-email" type="email" inputmode="email" autocomplete="email" placeholder="email@kamu.com" aria-label="Email">' +
    '<button type="button" class="pay-btn alt pay-send">Kirim kode ke email</button>' +
    '<p class="pay-sep">Sudah terima kode dari email?</p>' +
    '<input class="pay-code" type="text" autocomplete="off" autocapitalize="characters" placeholder="Kode buka level" aria-label="Kode buka level">' +
    '<button type="button" class="pay-btn pay-unlock">Buka semua level</button>' +
    '<p class="pay-status" aria-live="polite"></p>' +
    '<p class="pay-note">Mode Coding tetap gratis selamanya.</p>' +
    '</div>';
  document.body.appendChild(wrap);

  var statusEl = wrap.querySelector('.pay-status');
  function status(t) { statusEl.textContent = t; }
  function open() { wrap.classList.add('on'); status(''); var e = wrap.querySelector('.pay-email'); if (e) e.focus(); }
  function close() { wrap.classList.remove('on'); }

  wrap.querySelector('.x').addEventListener('click', close);
  wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && wrap.classList.contains('on')) close(); });

  var sendBtn = wrap.querySelector('.pay-send');
  sendBtn.addEventListener('click', async function () {
    var email = (wrap.querySelector('.pay-email').value || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status('Masukkan email yang benar.'); return; }
    sendBtn.disabled = true;
    status('Mengirim kode...');
    try {
      var payload = JSON.stringify({ email: email });
      var r = await fetch('/send-reveal', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload });
      if (r.status === 404) r = await fetch('/.netlify/functions/send-reveal', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: payload });
      var j = {};
      try { j = await r.json(); } catch (e) {}
      if (!r.ok || !j.ok) throw new Error(j.error || 'gagal');
      status('Kode sudah dikirim ke email kamu. Cek inbox atau folder spam.');
    } catch (e) {
      status('Gagal mengirim kode. Coba lagi sebentar.');
    }
    sendBtn.disabled = false;
  });

  wrap.querySelector('.pay-unlock').addEventListener('click', function () {
    var code = (wrap.querySelector('.pay-code').value || '').trim().toUpperCase();
    if (code !== CODE) { status('Kode belum benar. Cek email dari EduCatch.'); return; }
    try { localStorage.setItem('catUnlock', '1'); } catch (e) {}
    close();
    try { window.dispatchEvent(new Event('cw-unlock')); } catch (e) {}
  });

  window.CWPaywall = open;
})();
