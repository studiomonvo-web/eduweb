/* Donasi di DALAM web: tombol "trakteer" (glossy merah, kiri menu) membuka
   popup ala Coin Shop di dalam EduCatch — baris nominal pil krem dengan
   tombol hijau; langkah bayar terakhir dibuka di tab baru menuju Trakteer
   (halaman Trakteer melarang iframe dari situs lain: CSP frame-ancestors
   'self'), tab game tetap terbuka di belakangnya. */
(function () {
  var LINK = 'https://trakteer.id/vynaworks';
  if (document.getElementById('donateBtn')) return;

  var st = document.createElement('style');
  st.textContent =
    '#donateBtn{position:fixed;left:10px;top:calc(104px + env(safe-area-inset-top,0px));z-index:9994;display:none;min-height:44px;padding:.45em 1.15em!important;border-radius:999px!important;font-size:16px!important;touch-action:manipulation;cursor:pointer}' +
    '#donateBtn:active{transform:translateY(2px)}' +
    'body:has(#mn[style*="flex"]) #donateBtn{display:inline-flex}' +
    '@media (orientation:landscape){#donateBtn{top:auto;bottom:calc(88px + env(safe-area-inset-bottom,0px));transform:none}}' +
    '#donateWrap{position:fixed;inset:0;z-index:9997;display:none;place-items:center;background:rgba(10,10,16,.55);padding:calc(24px + env(safe-area-inset-top,0px)) calc(12px + env(safe-area-inset-right,0px)) calc(12px + env(safe-area-inset-bottom,0px)) calc(12px + env(safe-area-inset-left,0px));box-sizing:border-box}' +
    '#donateWrap.on{display:grid}' +
    '#donateCard{position:relative;width:min(430px,100%);box-sizing:border-box;padding:40px 18px 16px;border-radius:24px;background:linear-gradient(180deg,#ffeec2,#ffd98a);border:5px solid #2b6cb0;box-shadow:0 8px 0 rgba(27,80,140,.35),0 18px 36px rgba(0,0,0,.3);color:#4a3b36;font-family:"Baloo 2",system-ui,sans-serif;text-align:center;animation:donatePop .32s cubic-bezier(.34,1.56,.64,1) both}' +
    '@keyframes donatePop{from{opacity:0;transform:scale(.9) translateY(10px)}to{opacity:1;transform:none}}' +
    '#donateCard .ribbon{position:absolute;top:-20px;left:50%;transform:translateX(-50%);margin:0;background:linear-gradient(180deg,#ff7ad9,#ec3fae);color:#fff;font:900 20px/1 "Baloo 2",system-ui,sans-serif;padding:9px 46px 11px;clip-path:polygon(0 0,100% 0,92% 50%,100% 100%,0 100%,8% 50%);text-shadow:0 2px 0 rgba(146,64,124,.55);filter:drop-shadow(0 3px 0 rgba(27,80,140,.35));white-space:nowrap;z-index:6}' +
    '#donateCard .sub{margin:0 0 10px;font-size:13.5px;line-height:1.45;color:#7a5a2e;font-weight:700}' +
    '#donateCard .sub b{color:#c25e00}' +
    '#donateCard .rowitem{display:flex;align-items:center;gap:10px;background:#fff8e6;border:3px dashed #d9a441;border-radius:18px;padding:8px 10px;margin:8px 0;text-align:left}' +
    '#donateCard .ic{font-size:30px;line-height:1;flex:none}' +
    '#donateCard .amt{font:900 18px/1.1 "Baloo 2",system-ui,sans-serif;color:#6b4a00}' +
    '#donateCard .tag{display:inline-block;background:#ec3fae;color:#fff;font:900 9px/1 "Baloo 2",system-ui,sans-serif;padding:4px 8px;border-radius:999px;letter-spacing:.4px;vertical-align:middle;margin-left:2px}' +
    '#donateCard .buy{margin-left:auto;flex:none;background:linear-gradient(180deg,#8be26b,#52b52e);border:3px solid #2e7d18;border-radius:999px;box-shadow:0 4px 0 #2e7d18,inset 0 2px 0 rgba(255,255,255,.8);color:#fff;font:900 15px/1 "Baloo 2",system-ui,sans-serif;text-shadow:0 2px 0 rgba(32,94,14,.5);padding:10px 22px;text-decoration:none;touch-action:manipulation}' +
    '#donateCard .buy:active{transform:translateY(2px);box-shadow:0 1px 0 #2e7d18}' +
    '#donateCard .freein{flex:1;min-width:0;min-height:44px;padding:9px 14px;border-radius:999px;border:3px dashed #d9a441;background:#fff;color:#6b4a00;font:800 16px "Nunito",system-ui,sans-serif;box-sizing:border-box}' +
    '#donateCard .freein::placeholder{color:#b39b6d;font-weight:600}' +
    '#donateCard .hint{min-height:16px;margin:2px 0 0;font-size:12px;font-weight:700;color:#c0392b}' +
    '#donateCard .note{margin:10px 0 0;font-size:12px;line-height:1.4;color:#a07c3f;font-weight:600}' +
    '#donateCard .x{position:absolute;right:-14px;top:-14px;width:42px;height:42px;min-width:0!important;min-height:0!important;padding:0!important;display:grid;place-items:center;border-radius:50%;border:3px solid #b97e00;background:#ffd23f;box-shadow:0 3px 0 #b97e00!important;color:#7a5200;font:900 20px/1 system-ui;cursor:pointer;touch-action:manipulation;z-index:7}' +
    '#donateCard .x:hover{background:#ff5d5d;color:#fff;border-color:#b32727;box-shadow:0 3px 0 #b32727!important}' +
    '@media (orientation:landscape){#donateCard{width:min(460px,100%)}}' +
    '@media (max-height:540px){#donateCard{padding:36px 14px 10px}#donateCard .ribbon{font-size:17px;padding:7px 36px 9px}#donateCard .sub{font-size:12.5px;margin-bottom:6px}#donateCard .rowitem{padding:5px 9px;margin:6px 0}#donateCard .ic{font-size:24px}#donateCard .amt{font-size:16px}#donateCard .buy{padding:8px 18px;font-size:14px}#donateCard .freein{min-height:38px;padding:7px 12px}}' +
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

  function row(amt, tag) {
    return '<div class="rowitem"><span class="ic" aria-hidden="true">🪙</span>' +
      '<span class="amt">Rp' + amt.toLocaleString('id-ID') + (tag ? ' <span class="tag">' + tag + '</span>' : '') + '</span>' +
      '<a class="buy" href="' + LINK + '?amount=' + amt + '" target="_blank" rel="noopener">Donasi</a></div>';
  }
  var wrap = document.createElement('div');
  wrap.id = 'donateWrap';
  wrap.innerHTML =
    '<div id="donateCard" role="dialog" aria-modal="true" aria-label="Donasi EduCatch">' +
    '<button type="button" class="x" aria-label="Tutup">×</button>' +
    '<h2 class="ribbon">Traktir EduCatch</h2>' +
    '<p class="sub">aku ex guru yang lagi cari pemasukan dari game edukasi ini. <b>5rb = unlock semua level</b> — atau seikhlasnya juga boleh banget.</p>' +
    row(5000, 'UNLOCK SEMUA') + row(10000, '') + row(25000, '') + row(50000, '') +
    '<div class="rowitem"><span class="ic" aria-hidden="true">🪙</span>' +
    '<input class="freein" id="donateFree" type="number" inputmode="numeric" min="1000" step="1000" placeholder="Nominal lain…">' +
    '<a class="buy" id="donateGoCustom" href="' + LINK + '?amount=1000" target="_blank" rel="noopener">Donasi</a></div>' +
    '<p class="hint" id="donateHint"></p>' +
    '<p class="note">Pembayaran diproses aman di Trakteer (QRIS / e-wallet / VA) di tab baru. Popup ini ada di dalam EduCatch, tab game kamu tetap terbuka.</p>' +
    '</div>';
  document.body.appendChild(wrap);

  var free = wrap.querySelector('#donateFree');
  var goCustom = wrap.querySelector('#donateGoCustom');
  var hint = wrap.querySelector('#donateHint');
  free.addEventListener('input', function () {
    var n = parseInt(free.value, 10);
    if (free.value && !isNaN(n) && n < 1000) { hint.textContent = 'Minimal Rp1.000 ya.'; goCustom.href = LINK + '?amount=1000'; }
    else { hint.textContent = ''; goCustom.href = LINK + '?amount=' + (isNaN(n) ? 1000 : n); }
  });

  function open() {
    wrap.classList.add('on');
    var x = wrap.querySelector('.x');
    if (x) x.focus();
  }
  function close() { wrap.classList.remove('on'); }
  btn.addEventListener('click', open);
  wrap.querySelector('.x').addEventListener('click', close);
  wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
  wrap.querySelectorAll('.buy').forEach(function (a) { a.addEventListener('click', function () { setTimeout(close, 300); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && wrap.classList.contains('on')) close(); });
})();
