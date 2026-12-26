/* karakter.js: maskot spesial Cockatiel (Cockatiel_Transparent_GIFs_All21).
   Bisa dipilih HANYA setelah traktir Rp5.000 (token 'catToken' yang sama
   dengan unlock semua level di donate.js / CWEntitlement). Pilihan
   disimpan di localStorage 'cwChar'.
   Dimuat tepat setelah catposes.js (sebelum menu.js/editor.js) supaya
   window.__CWCOCKATIEL sudah terpasang saat menu & editor pertama digambar.
   Saat aktif, semua pose kucing diganti GIF Cockatiel:
   - pose adegan semua game: mutasi SZ (dipakai cat() di index.html)
   - koleksi pose: mutasi CWCATPOSES (menu nextCatPose + juice dex/toast)
   - slot peta & kartu menang: cabang window.__CWCOCKATIEL di menu.js
   - sprite editor Coding: cabang window.__CWCOCKATIEL di editor.js (ART)
   - kucing mode joystick: observer pada #gCat */
(function () {
  'use strict';
  var DIR = 'Cockatiel/';
  var FILES = {
    idle: 'Cockatiel_01_Idle_Blink_Breathe.gif', sing: 'Cockatiel_02_Singing_Notes.gif',
    fly: 'Cockatiel_03_Flying_Flap.gif', dance: 'Cockatiel_04_Dance_Groove.gif',
    dj: 'Cockatiel_05_Headphones_Beat.gif', peck: 'Cockatiel_06_Peck_Seeds.gif',
    love: 'Cockatiel_07_Love_Hearts_Rise.gif', sleep: 'Cockatiel_08_Sleep_Zzz.gif',
    wave: 'Cockatiel_09_Wave_Hello.gif', sneeze: 'Cockatiel_10_Sneeze_Burst.gif',
    cold: 'Cockatiel_11_Cold_Shiver_Snow.gif', angry: 'Cockatiel_12_Angry_Shake.gif',
    shock: 'Cockatiel_13_Surprised_Jump.gif', cry: 'Cockatiel_14_Cry_Tears.gif',
    cheer: 'Cockatiel_15_Confetti_Cheer.gif', dizzy: 'Cockatiel_16_Dizzy_Stars.gif',
    curious: 'Cockatiel_17_Curious_Tilt.gif', rain: 'Cockatiel_18_Rain_Umbrella.gif',
    wizard: 'Cockatiel_19_Wizard_Sparkle.gif', cool: 'Cockatiel_20_Cool_Shades_Bop.gif',
    wing: 'Cockatiel_21_Wing_Flap_Excited.gif'
  };
  var RULES = [
    [/headphone|dj_/, 'dj'], [/disco|dance|bop/, 'dance'], [/sing|megaphone/, 'sing'],
    [/love|heart/, 'love'], [/sleep|nap|yawn|meditat|pillow/, 'sleep'], [/sneeze/, 'sneeze'],
    [/cold|winter|shiver|snow|storm|mitten/, 'cold'], [/wizard|magic/, 'wizard'],
    [/rain|umbrella/, 'rain'], [/cool|shade|hot_day/, 'cool'],
    [/cry|tears|sad|stream/, 'cry'],
    [/angry|stomp|boxing|karate|ninja|sword|barbell|flex_muscles|warrior|kick/, 'angry'],
    [/scared|shock|surprise|stuck|hide|peek|hug_self|gasp/, 'shock'],
    [/dizzy|spin|dazed|cartwheel|handstand|backflip|ballet|yoga|balance|surf|skate|limbo|split|tuck|blur/, 'dizzy'],
    [/cheer|trophy|confetti|firework|leap|applause|celebrat/, 'cheer'],
    [/peck|seed/, 'peck'],
    [/super_flight|fly|flight|kite|balloon|dive|slide|soar|jump/, 'fly'],
    [/run|dash|sprint|walk|hop|pounce/, 'wing'],
    [/wave|hello|point|salute|bow|waiter|right|left|_up/, 'wave'],
    [/idea|thinking|curious|telescope|flashlight|binocular|reading|glasses|chin|shrug|painter|chef|photo|fish|pirate|cowboy|hero|referee|phone|texting|astronaut|juggl|throw|pull|push|lift|stack|giant|tangled|tug|plant|dig|wish|peel|wind/, 'curious']
  ];
  function relFor(t) {
    t = String(t || '').toLowerCase();
    for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(t)) return DIR + FILES[RULES[i][1]];
    return DIR + FILES.idle;
  }
  /* entitlement sendiri (belum bergantung donate.js yang dimuat belakangan):
     token 'catToken' payload.exp belum lewat — algoritma sama dengan donate.js */
  function tokenOk() {
    try {
      var t = localStorage.getItem('catToken');
      if (!t) return false;
      var p = String(t).split('.');
      if (p.length !== 2 || !p[0]) return false;
      var b = p[0].replace(/-/g, '+').replace(/_/g, '/');
      while (b.length % 4) b += '=';
      var j = JSON.parse(decodeURIComponent(escape(atob(b))));
      return isFinite(j.exp) && Number(j.exp) * 1000 > Date.now();
    } catch (e) { return false; }
  }
  function has() { return tokenOk() || !!(window.CWEntitlement && CWEntitlement.has()); }
  function saved() { try { return localStorage.getItem('cwChar') || ''; } catch (e) { return ''; } }
  function char() { return (saved() === 'cockatiel' && has()) ? 'cockatiel' : 'kucing'; }
  function setFlag() { window.__CWCOCKATIEL = char() === 'cockatiel'; }

  var szDone = false;
  function applySZ() {
    if (szDone || char() !== 'cockatiel') return;
    try {
      if (typeof SZ === 'undefined') return;
      Object.keys(SZ).forEach(function (k) { SZ[k] = [175, relFor(k + ' ' + ((SZ[k] && SZ[k][1]) || ''))]; });
      szDone = true;
    } catch (e) {}
  }
  function apply() {
    setFlag();
    if (char() !== 'cockatiel') return;
    try { document.documentElement.classList.add('cw-ck'); } catch (e) {}
    try { /* koleksi pose: menu (nextCatPose) + juice (dex/toast) */
      (window.CWCATPOSES || []).forEach(function (p) { if (p[2].indexOf('.gif') < 0) { p[1] = 175; p[2] = relFor(p[0] + ' ' + p[2]); } });
    } catch (e) {}
    applySZ();
    if (!szDone) addEventListener('DOMContentLoaded', applySZ, { once: true });
    try { /* mode joystick: tukar #gCat apa pun yang dipasang loop game */
      var gc = document.getElementById('gCat');
      if (gc && !gc.__cwCkObs) {
        gc.__cwCkObs = true;
        new MutationObserver(function () {
          var s = gc.getAttribute('src') || '';
          if (!s || s.indexOf('Cockatiel') >= 0) return;
          gc.src = 'assets/' + relFor(s);
        }).observe(gc, { attributes: true, attributeFilter: ['src'] });
        if (gc.getAttribute('src') && gc.getAttribute('src').indexOf('Cockatiel') < 0)
          gc.src = 'assets/' + relFor(gc.getAttribute('src'));
      }
    } catch (e) {}
    try { /* maskot peta #mcat (dibuat menu belakangan): tukar bila muncul/berubah */
      if (!window.__cwCkIv) window.__cwCkIv = setInterval(function () {
        if (char() !== 'cockatiel') return;
        document.querySelectorAll('#mcat img,#mcat').forEach(function (el) {
          var im = el.tagName === 'IMG' ? el : el.querySelector('img');
          if (im && (im.getAttribute('src') || '').indexOf('Cockatiel') < 0) im.src = 'assets/' + DIR + FILES.wave;
        });
      }, 1500);
    } catch (e) {}
  }

  /* ---------- UI: tombol di bar bahasa (#langSw, sebelah ID/EN) + panel ---------- */
  var btn, panel, lockBadge;
  function refreshBtn() {
    if (!btn || !panel) return;
    btn.querySelector('.face').textContent = char() === 'cockatiel' ? 'CK' : 'CAT';
    lockBadge.style.display = has() ? 'none' : 'grid';
    btn.title = char() === 'cockatiel' ? 'Cockatiel (Spesial)' : (has() ? 'Pilih karakter: Cockatiel terbuka!' : 'Pilih karakter (Cockatiel: traktir Rp5.000)');
    var c1 = panel.querySelector('[data-char="kucing"]'), c2 = panel.querySelector('[data-char="cockatiel"]');
    if (c1) c1.classList.toggle('on', char() === 'kucing');
    if (c2) { c2.classList.toggle('on', char() === 'cockatiel');
      c2.querySelector('.char-lock').innerHTML = has() ? 'Terbuka &#10003; &mdash; traktir Rp5.000' : '<svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="1.5" y="5.5" width="9" height="7" rx="1.5" fill="#fff" stroke="#fff" stroke-width=".5"/><path d="M3.5 5.5V3.5a2.5 2.5 0 0 1 5 0v2" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none"/><circle cx="6" cy="9" r="1.1" fill="#ff5d8f"/></svg> Traktir Rp5.000 untuk membuka'; }
  }
  function buildUI() {
    if (document.getElementById('charBtn') || !document.body) return;
    var st = document.createElement('style');
    st.id = 'charStyle';
    st.textContent =
      '#langSw button#charBtn{display:inline-flex;align-items:center;gap:2px;padding:2px 7px;min-width:0;position:relative;font-size:15px;line-height:1}'
      + '#charBtn .lock{position:absolute;right:-5px;top:-6px;width:15px;height:15px;border-radius:50%;background:#ff5d8f;border:1.5px solid #fff;color:#fff;font-size:8px;display:grid;place-items:center}'
      + 'html.cw-ck #mn .cat-spr{object-fit:cover}'
      + '#charPanel{position:fixed;inset:0;z-index:9996;display:none;place-items:center;background:rgba(40,25,15,.45)}'
      + '#charPanel.open{display:grid}'
      + '#charPanel .card{background:linear-gradient(180deg,#ff8fb0 0%,#ff5d8f 55%,#f2477e 100%)!important;border:3px solid #c22a5c!important;border-radius:22px!important;padding:18px 20px!important;width:min(430px,92vw);box-shadow:inset 0 2px 0 rgba(255,255,255,.45),inset 0 -4px 0 rgba(0,0,0,.18),0 10px 0 rgba(0,0,0,.3)!important;text-align:center;font-family:"Baloo 2","Trebuchet MS",sans-serif!important;color:#fff!important;position:relative;overflow:hidden}'
      + '#charPanel .card::before{content:"";position:absolute;inset:0 0 auto 0;height:46%;background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,0));pointer-events:none}'
      + '#charPanel h2{margin:2px 0 4px;font-size:22px;color:#fff;text-shadow:0 2px 0 rgba(140,20,60,.45)}'
      + '#charPanel p{margin:0 0 12px;font-size:14px;color:#fff;text-shadow:0 1px 0 rgba(140,20,60,.35)}'

      + '#charPanel .row{display:flex;gap:12px;justify-content:center}'
      + '#charPanel .opt{flex:1;border:0;background:transparent;border-radius:16px;padding:10px 6px 8px;cursor:pointer;font:inherit;color:#fff;transition:background .18s ease}'
      + '#charPanel .opt:hover,#charPanel .opt.on{background:rgba(255,255,255,.14);box-shadow:none}'
      + '#charPanel .opt img{height:86px;width:auto;max-width:90%;object-fit:contain;display:block;margin:0 auto 4px}'
      + '#charPanel .opt b{display:block;font-size:16px;color:#fff;text-shadow:0 1px 0 rgba(140,20,60,.4)}'
      + '#charPanel .opt .char-lock{display:block;font-size:12px;color:#fff;margin-top:2px}'
      + '#charPanel .opt .char-lock-paid{display:flex;align-items:center;gap:3px;justify-content:center;font-size:12px;color:#fff;margin-top:2px}'
      + '#charPanel .x{float:right;border:0;background:#fff;color:#d6336c;width:34px;height:34px;border-radius:50%;font-size:16px;font-weight:800;cursor:pointer;box-shadow:0 2px 0 rgba(140,20,60,.35)}';
    document.head.appendChild(st);

    btn = document.createElement('button');
    btn.id = 'charBtn'; btn.type = 'button';
    btn.setAttribute('aria-label', 'Pilih karakter');
    btn.innerHTML = '<span class="face">&#9654;</span><span class="lock">&#128274;</span>';
    lockBadge = btn.querySelector('.lock');
    btn.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    btn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); panel.classList.add('open'); refreshBtn(); });
    var mount = function () {
      var sw = document.getElementById('langSw');
      if (!sw) return false;
      sw.insertBefore(btn, sw.firstChild);
      return true;
    };
    if (!mount()) {
      var mo = new MutationObserver(function () { if (mount()) mo.disconnect(); });
      mo.observe(document.documentElement, { childList: true, subtree: true });
    }

    panel = document.createElement('div');
    panel.id = 'charPanel';
    panel.innerHTML = '<div class="card"><button type="button" class="x" aria-label="Tutup">&#10005;</button>'
      + '<h2>Pilih Teman Main</h2><p>Berlaku di semua game: peta, adegan, joystick, dan Coding.</p><div class="row">'
      + '<button type="button" class="opt on" data-char="kucing"><img src="assets/Cat_09_Walk.png" alt="Kucing"><b>Kucing</b><span class="char-lock">Gratis</span></button>'
      + '<button type="button" class="opt" data-char="cockatiel"><img src="assets/' + DIR + FILES.wave + '" alt="Cockatiel"><b>Cockatiel</b><span class="char-lock char-lock-paid"><svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="1.5" y="5.5" width="9" height="7" rx="1.5" fill="#fff" stroke="#fff" stroke-width=".5"/><path d="M3.5 5.5V3.5a2.5 2.5 0 0 1 5 0v2" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none"/><circle cx="6" cy="9" r="1.1" fill="#ff5d8f"/></svg> Traktir Rp5.000 untuk membuka</span></button>'
      + '</div></div>';
    document.body.appendChild(panel);
    panel.querySelector('.x').addEventListener('click', function () { panel.classList.remove('open'); });
    panel.addEventListener('click', function (e) { if (e.target === panel) panel.classList.remove('open'); });
    panel.querySelector('[data-char="kucing"]').addEventListener('click', function () {
      try { localStorage.setItem('cwChar', 'kucing'); } catch (e) {}
      location.reload();
    });
    panel.querySelector('[data-char="cockatiel"]').addEventListener('click', function () {
      if (has()) {
        try { localStorage.setItem('cwChar', 'cockatiel'); } catch (e) {}
        location.reload();
      } else {
        panel.classList.remove('open');
        var rb = document.getElementById('revealBtn');
        if (rb) rb.click();
        else alert('Traktir Rp5.000 dulu (tombol Trakteer di menu) untuk membuka Cockatiel.');
      }
    });
    refreshBtn();
  }

  setFlag();
  apply();
  if (document.body) buildUI();
  else addEventListener('DOMContentLoaded', buildUI);
  addEventListener('cw-unlock', function () { setFlag(); refreshBtn(); if (saved() === 'cockatiel' && !szDone) location.reload(); });
  addEventListener('cw-lock', function () {
    var was = window.__CWCOCKATIEL;
    setFlag(); refreshBtn();
    if (was && !window.__cwCkRelock) { window.__cwCkRelock = true; location.reload(); }
  });
})();
