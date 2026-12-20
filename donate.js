/* Donasi di DALAM web: tombol "Donasi" di kiri menu membuka popup nominal
   di dalam EduCatch; langkah bayar terakhir dibuka di tab baru menuju
   Trakteer (halaman Trakteer melarang iframe dari situs lain:
   CSP frame-ancestors 'self'), tab game tetap terbuka di belakangnya. */
(function () {
  var LINK = 'https://trakteer.id/vynaworks';
  if (document.getElementById('donateBtn')) return;

  var st = document.createElement('style');
  st.textContent =
    '#donateBtn{position:fixed;left:10px;top:calc(104px + env(safe-area-inset-top,0px));z-index:9994;display:none;align-items:center;gap:6px;min-height:44px;padding:9px 18px;border-radius:999px;background:linear-gradient(180deg,#ffe066,#ffc21c)!important;border:3px solid #b97e00!important;box-shadow:0 4px 0 #b97e00,inset 0 2px 0 rgba(255,255,255,.65)!important;color:#6b4a00!important;font:900 16px/1 "Baloo 2",system-ui,sans-serif!important;text-decoration:none!important;text-shadow:0 1px 0 rgba(255,255,255,.5)!important;touch-action:manipulation;cursor:pointer}' +
    '#donateBtn:active{transform:translateY(2px)}' +
    'body:has(#mn[style*="flex"]) #donateBtn{display:inline-flex}' +
    '@media (orientation:landscape){#donateBtn{top:50%;transform:translateY(-50%)}}' +
    '#donateWrap{position:fixed;inset:0;z-index:9997;display:none;place-items:center;background:rgba(10,10,16,.66);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);padding:calc(12px + env(safe-area-inset-top,0px)) calc(12px + env(safe-area-inset-right,0px)) calc(12px + env(safe-area-inset-bottom,0px)) calc(12px + env(safe-area-inset-left,0px));box-sizing:border-box}' +
    '#donateWrap.on{display:grid}' +
    '#donateCard{position:relative;width:min(430px,100%);max-height:100%;overflow-y:auto;box-sizing:border-box;padding:22px 20px 16px;border-radius:12px;background:linear-gradient(180deg,#464650,#33333d);border:2px solid #17171d;box-shadow:0 20px 55px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.22),inset 0 4px 0 #ffc21c;color:#f2f2f5;font-family:"Nunito",system-ui,sans-serif;text-align:center;animation:donatePop .28s cubic-bezier(.2,.9,.3,1.15) both}' +
    '@keyframes donatePop{from{opacity:0;transform:scale(.92) translateY(10px)}to{opacity:1;transform:none}}' +
    '#donateCard .cat{font-size:34px;line-height:1;display:block;margin-bottom:2px}' +
    '#donateCard h2{margin:2px 0 4px;font-size:20px;font-weight:900;color:#fff}' +
    '#donateCard .sub{margin:0 0 12px;font-size:13.5px;line-height:1.45;color:#d8d8e2;font-weight:600}' +
    '#donateCard .chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:10px}' +
    '#donateCard .chip{position:relative;min-height:44px;padding:9px 14px;border-radius:8px;border:1px solid #17171d;background:linear-gradient(180deg,#6d6d78,#4b4b54);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 3px 0 #17171d;color:#fff;font:900 15px/1.15 "Nunito",system-ui,sans-serif;cursor:pointer;touch-action:manipulation}' +
    '#donateCard .chip small{display:block;font-size:10px;font-weight:800;color:#ffd84d;letter-spacing:.3px}' +
    '#donateCard .chip.sel{background:linear-gradient(180deg,#3db4ff,#0078d7);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 3px 0 #17171d;outline:3px solid #ffc21c;outline-offset:1px}' +
    '#donateCard .free{display:flex;align-items:center;gap:8px;justify-content:center;margin-bottom:12px;color:#d8d8e2;font-weight:800;font-size:14px}' +
    '#donateCard .free input{width:150px;min-height:44px;padding:9px 12px;border-radius:8px;border:1px solid #17171d;background:#26262e;color:#fff;font:800 16px "Nunito",system-ui,sans-serif;text-align:center;box-sizing:border-box}' +
    '#donateCard .free input::placeholder{color:#9a9aa8;font-weight:600}' +
    '#donateCard .hint{min-height:16px;margin:-6px 0 8px;font-size:12px;font-weight:700;color:#ffb3b3}' +
    '#donateCard .go{display:inline-block;width:100%;box-sizing:border-box;padding:13px 18px;border-radius:8px;border:1px solid #17171d;background:linear-gradient(180deg,#3db4ff,#0078d7);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 4px 0 #17171d;color:#fff;font:900 17px/1.2 "Nunito",system-ui,sans-serif;text-decoration:none;touch-action:manipulation}' +
    '#donateCard .go:active{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 1px 0 #17171d}' +
    '#donateCard .note{margin:10px 0 0;font-size:12px;line-height:1.4;color:#a9a9b8;font-weight:600}' +
    '#donateCard .x{position:absolute;right:10px;top:10px;width:36px;height:36px;min-width:0!important;min-height:0!important;padding:0!important;display:grid;place-items:center;border-radius:8px;border:1px solid #17171d;background:linear-gradient(180deg,#565661,#3c3c46);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 2px 0 #17171d!important;color:#fff;font:900 19px/1 system-ui;cursor:pointer;touch-action:manipulation}' +
    '#donateCard .x:hover{background:linear-gradient(180deg,#e04848,#b32727)}' +
    '@media (orientation:landscape){#donateCard{width:min(540px,100%)}}' +
    '@media (max-height:500px){#donateCard{padding:14px 16px 12px}#donateCard .cat{font-size:24px}#donateCard h2{font-size:17px;margin:0 0 2px}#donateCard .sub{font-size:12.5px;margin:0 0 8px}#donateCard .chips{gap:6px;margin-bottom:8px}#donateCard .chip{min-height:38px;padding:7px 12px;font-size:14px}#donateCard .free{margin-bottom:8px}#donateCard .free input{min-height:38px;padding:7px 10px}}' +
    '@media (prefers-reduced-motion:reduce){#donateCard{animation:none}}';
  document.head.appendChild(st);

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'donateBtn';
  btn.setAttribute('aria-label', 'Buka donasi');
  btn.textContent = '💛 Donasi';
  document.body.appendChild(btn);

  var wrap = document.createElement('div');
  wrap.id = 'donateWrap';
  wrap.innerHTML =
    '<div id="donateCard" role="dialog" aria-modal="true" aria-label="Donasi EduCatch">' +
    '<button type="button" class="x" aria-label="Tutup">×</button>' +
    '<span class="cat" aria-hidden="true">🐱</span>' +
    '<h2>Traktir EduCatch</h2>' +
    '<p class="sub">aku ex guru yang lagi cari pemasukan dari game edukasi ini.<br><b style="color:#ffd84d">5rb = unlock semua level</b> — atau seikhlasnya juga boleh banget.</p>' +
    '<div class="chips">' +
    '<button type="button" class="chip sel" data-amt="5000">Rp5.000<small>UNLOCK SEMUA</small></button>' +
    '<button type="button" class="chip" data-amt="10000">Rp10.000</button>' +
    '<button type="button" class="chip" data-amt="25000">Rp25.000</button>' +
    '<button type="button" class="chip" data-amt="50000">Rp50.000</button>' +
    '</div>' +
    '<label class="free">atau nominal lain: <input id="donateFree" type="number" inputmode="numeric" min="1000" step="1000" placeholder="cth: 7000"></label>' +
    '<p class="hint" id="donateHint"></p>' +
    '<a class="go" id="donateGo" href="' + LINK + '?amount=5000" target="_blank" rel="noopener">Lanjut Bayar di Trakteer →</a>' +
    '<p class="note">Popup ini ada di dalam EduCatch — pembayaran diproses aman di Trakteer (QRIS / e-wallet / VA) di tab baru. Tab game kamu tetap terbuka.</p>' +
    '</div>';
  document.body.appendChild(wrap);

  var go = wrap.querySelector('#donateGo');
  var free = wrap.querySelector('#donateFree');
  var hint = wrap.querySelector('#donateHint');
  var chips = Array.prototype.slice.call(wrap.querySelectorAll('.chip'));
  var amount = 5000;

  function setAmount(n) {
    amount = n;
    go.href = LINK + '?amount=' + n;
    hint.textContent = (free.value && n < 1000) ? 'Minimal Rp1.000 ya — atau pilih nominal cepat di atas.' : '';
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      chips.forEach(function (x) { x.classList.remove('sel'); });
      c.classList.add('sel');
      free.value = '';
      setAmount(parseInt(c.dataset.amt, 10) || 5000);
    });
  });
  free.addEventListener('input', function () {
    var n = parseInt(free.value, 10);
    if (free.value && !isNaN(n)) { chips.forEach(function (x) { x.classList.remove('sel'); }); setAmount(n); }
    else if (!free.value) { setAmount(5000); }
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
  go.addEventListener('click', function () { setTimeout(close, 300); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && wrap.classList.contains('on')) close(); });
})();
