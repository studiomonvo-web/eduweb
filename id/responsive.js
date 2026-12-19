/* EduCatch — runtime viewport fitting for popups and dynamic browser chrome.
   No gameplay/physics/scoring changes. */
(function () {
  var root = document.documentElement;
  var raf = 0;
  function vh() {
    var v = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    return v > 0 ? v : window.innerHeight;
  }
  /* The popup frame keeps the cat art ratio in CSS. Here we only expose its
     real width as --pw so text, icons and padding scale with the frame on
     both phones and desktop. */
  function fitPopup(popup) {
    if (!popup) return;
    popup.style.maxHeight = '';
    var r = popup.getBoundingClientRect();
    if (r.width > 0) popup.style.setProperty('--pw', r.width.toFixed(1) + 'px');
    var body = popup.querySelector('.isiteks');
    if (body) {
      body.style.maxHeight = '';
      body.style.overflowY = 'auto';
    }
  }
  function fit() {
    raf = 0;
    root.style.setProperty('--app-vh', vh() + 'px');
    var sheet = document.getElementById('sheet');
    if (!sheet) return;
    var cs = getComputedStyle(sheet);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    var card = sheet.querySelector('.card');
    if (!card) return;
    fitPopup(card.querySelector('.ehasil'));
    fitPopup(card.querySelector('.awan'));
  }
  function schedule() {
    if (raf) return;
    raf = requestAnimationFrame(fit);
  }
  function on() {
    fit();
    setTimeout(fit, 120);
  }
  window.addEventListener('load', on);
  window.addEventListener('resize', on);
  window.addEventListener('orientationchange', function () { setTimeout(on, 120); });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', on);
    window.visualViewport.addEventListener('scroll', schedule);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(on);
  var obs = new MutationObserver(schedule);
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  on();
})();
