/* desktop.js — dukungan laptop & desktop untuk EduCatch.
   Dimuat setelah action.js / gamepad.js. Tidak mengubah file lain.

   Yang ditambahkan:
   1. Mouse-follow tanpa klik untuk game drag/steer — kucing mengikuti
      posisi mouse di atas canvas tanpa perlu click-and-drag.
   2. Keyboard hold untuk STEER — tahan ← → / A D agar kucing gerak terus.
   3. Cursor feedback — canvas ganti cursor sesuai tipe game aktif.
   4. Hint keyboard — pojok kanan bawah canvas menampilkan kontrol
      (hanya di perangkat non-touchonly).
   5. Touch-scroll prevention — cegah halaman scroll saat jari di canvas.
*/
(function () {
  'use strict';

  /* Tunggu ACT (action.js) dan CWACT tersedia. */
  var _attempts = 0;
  function init() {
    _attempts++;
    if (_attempts > 300) return; /* 3 detik timeout */
    if (!window.ACT || !window.CWACT || !window.ACT.canvas) {
      setTimeout(init, 10);
      return;
    }
    setup();
  }

  function setup() {
    var canvas = window.ACT.canvas;
    var ACT    = window.ACT;
    var CWACT  = window.CWACT;

    /* ---- deteksi pointer type ---- */
    /* isTouchOnly: tidak ada pointer halus (mouse/stylus) sama sekali. */
    var isTouchOnly = typeof matchMedia === 'function' &&
      matchMedia('(any-pointer: coarse) and (any-hover: none)').matches;

    /* ---- 1. Touch-scroll prevention ---- */
    canvas.addEventListener('touchmove', function (e) {
      e.preventDefault();
    }, { passive: false });

    /* ---- state internal ---- */
    var mouseDown = false;

    /* ---- 2. Cursor feedback ---- */
    var DRAG_KEYS = new Set([
      'steer', 'cut', 'layang', 'prisma', 'sapu',
      'parasut', 'kapal', 'magnet', 'trace'
    ]);

    function isDragGame(s) {
      if (!s || !s.m) return false;
      if (s.verb === 'drag') return true;
      if (s.key && DRAG_KEYS.has(String(s.key).toLowerCase())) return true;
      if (typeof s.m.drag === 'function') return true;
      return false;
    }

    function updateCursor() {
      var s = CWACT.s;
      if (!s || s.p === 'done') { canvas.style.cursor = 'pointer'; return; }
      if (isDragGame(s)) {
        canvas.style.cursor = mouseDown ? 'grabbing' : 'grab';
      } else {
        canvas.style.cursor = 'pointer';
      }
    }

    canvas.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'touch') { mouseDown = true; updateCursor(); }
    }, true);
    window.addEventListener('pointerup', function (e) {
      if (e.pointerType !== 'touch') { mouseDown = false; updateCursor(); }
    }, true);
    window.addEventListener('pointercancel', function (e) {
      if (e.pointerType !== 'touch') { mouseDown = false; updateCursor(); }
    }, true);

    setInterval(updateCursor, 300);

    /* ---- 3. Mouse-follow tanpa klik untuk drag/steer games ---- */
    /*
     * Di mobile, kucing di-steer dengan slide jari yang sudah di-track
     * action.js via pointermove+down. Di desktop, kita tambahkan tracking
     * saat mouse bergerak TANPA klik — cukup hover — supaya kucing langsung
     * mengikuti mouse, sama natural-nya dengan mobile.
     *
     * Jika mouseDown==true, action.js sudah menangani; kita skip.
     */
    canvas.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      if (mouseDown) return; /* action.js handle ini */
      var s = CWACT.s;
      if (!s || s.fresh || s.p === 'done' || !isDragGame(s)) return;

      var r = canvas.getBoundingClientRect();
      if (!r.width) return;
      var nx = (e.clientX - r.left) / r.width;
      var ny = (e.clientY - r.top)  / r.height;
      nx = Math.max(0, Math.min(1, nx));
      ny = Math.max(0, Math.min(1, ny));

      try {
        /* Forward ke drag method mini-game jika ada */
        if (typeof s.m.drag === 'function') {
          s.m.drag(nx, ny);
        }
        /* Update s.tp supaya game yang baca tp juga dapat posisi terbaru */
        var W = CWACT.W, H = CWACT.H, T = CWACT.T;
        s.tp = [nx * W, ny * H, T];
      } catch (_) {}
    }, { passive: true });

    /* ---- 4. Keyboard hold untuk STEER & drag games ---- */
    /*
     * action.js sudah handle keydown → press() sekali, tapi untuk STEER
     * kita butuh gerakan berkelanjutan selama tombol ditahan.
     * Kita track keys yang sedang held dan update posisi lewat drag().
     */
    var keysHeld = {};
    var SPEED = 0.013; /* fraksi lebar canvas per tick 16ms (~0.8 lebar/detik) */

    window.addEventListener('keydown', function (e) { keysHeld[e.key] = true; }, true);
    window.addEventListener('keyup',   function (e) { delete keysHeld[e.key]; }, true);

    setInterval(function () {
      var s = CWACT.s;
      if (!s || s.fresh || s.p === 'done' || !isDragGame(s)) return;

      var left  = !!(keysHeld['ArrowLeft']  || keysHeld['a'] || keysHeld['A']);
      var right = !!(keysHeld['ArrowRight'] || keysHeld['d'] || keysHeld['D']);
      if (!left && !right) return;

      var W = CWACT.W, H = CWACT.H, T = CWACT.T;
      /* Posisi x saat ini: dari s.x (STEER), fallback ke s.tp, fallback .5 */
      var curX = s.x != null ? s.x / W :
                 (s.tp ? s.tp[0] / W : 0.5);
      curX += right ? SPEED : -SPEED;
      curX = Math.max(0.05, Math.min(0.95, curX));

      var curY = s.tp ? s.tp[1] / H : 0.5;

      try {
        if (typeof s.m.drag === 'function') s.m.drag(curX, curY);
        s.tp = [curX * W, curY * H, T];
      } catch (_) {}
    }, 16);

    /* ---- 5. Hint keyboard ---- */
    if (isTouchOnly) return; /* tidak perlu di HP murni */

    var hint = document.createElement('div');
    hint.id = 'cw-kb-hint';
    hint.setAttribute('aria-hidden', 'true');
    hint.style.cssText =
      'position:absolute;right:8px;bottom:8px;pointer-events:none;z-index:20;' +
      'display:none;background:transparent;color:#fff8e6;' +
      'text-shadow:0 2px 0 rgba(25,16,38,.75),1.5px 0 0 rgba(25,16,38,.75),-1.5px 0 0 rgba(25,16,38,.75),0 -1.5px 0 rgba(25,16,38,.75);' +
      'font:700 12px/1.4 "Baloo 2",system-ui,sans-serif;white-space:pre;' +
      'transition:opacity .3s ease-out;';

    var wrap = document.getElementById('wrap');
    if (wrap) {
      if (!wrap.style.position || wrap.style.position === 'static') {
        wrap.style.position = 'relative';
      }
      wrap.appendChild(hint);
    } else {
      document.body.appendChild(hint);
    }

    function getHint(s) {
      if (!s || s.fresh || s.p === 'done' || String(s.key || '').indexOf('gx_') === 0) return '';
      var v   = s.verb || '';
      var key = String(s.key || '').toLowerCase();

      /* Sepeda */
      if (s.m === CWACT.BIKE || key === 'helm') {
        if (s.p === 'helm') return 'Klik / Spasi';
        return 'Tahan = kayuh  •  W / ↑ / Spasi = lompat';
      }
      /* Tangga — alternate kiri/kanan */
      if (v === 'alternate' ||
          (s.m && s.left !== undefined && s.right !== undefined)) {
        return '◀ A  =  kiri     ▶ D  =  kanan';
      }
      /* Drag / steer */
      if (isDragGame(s)) {
        return 'Geser mouse  atau  ← →';
      }
      /* Lempar */
      if (s.m === CWACT.THROW) {
        return 'Klik = lempar\nTahan+geser kiri = ancang-ancang';
      }
      /* Hold-and-release */
      if (v === 'holdrelease') {
        return 'Tahan Spasi / klik — lepas di zona hijau';
      }
      /* Hold biasa */
      if (v === 'hold' ||
          (s.m && typeof s.m.press === 'function' &&
           typeof s.m.release === 'function' &&
           s.m !== CWACT.THROW)) {
        return 'Tahan Spasi / klik';
      }
      /* Timing */
      if (v === 'timing') {
        return 'Klik / Spasi saat penanda di zona hijau';
      }
      /* Tap cepat */
      if (v === 'tapburst') return 'Klik / Spasi seirama napas';
      /* Default */
      return 'Klik / Spasi';
    }

    var lastTxt = '';
    setInterval(function () {
      var s = CWACT.s;
      var canvasVisible = canvas.style.display !== 'none';
      var txt = canvasVisible ? getHint(s) : '';
      if (txt === lastTxt) return;
      lastTxt = txt;
      if (txt) {
        hint.textContent = txt;
        hint.style.display = 'block';
        /* forceReflow sebelum mengubah opacity supaya transisi berjalan */
        void hint.offsetWidth;
        hint.style.opacity = '1';
      } else {
        hint.style.opacity = '0';
        setTimeout(function () {
          if (hint.style.opacity === '0') hint.style.display = 'none';
        }, 350);
      }
    }, 400);
  }

  /* Mulai setelah DOM siap. */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    setTimeout(init, 0);
  }
})();
