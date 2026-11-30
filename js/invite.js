/* Einladungs-Popup: erscheint einmal pro Sitzung, wenn jemand 60 Sekunden nichts tut
   (kein Scrollen, Tippen, Klicken). Nicht, wenn das Formular gerade sichtbar ist oder
   schon jemand etwas eingetippt hat. Gleicher Sitzungsschlüssel wie auf /beratung. */
(function () {
  var IDLE_MS = 60000, timer, done = false;
  try { if (sessionStorage.getItem('yf-pop') || sessionStorage.getItem('yf-sent')) done = true; } catch (e) {}
  if (done) return;

  var T = {
    de: { t: 'Hast du gefunden, was du suchst?', p: 'Dann lass uns einfach kurz sprechen. Wir schauen in deinem Tempo, was zu dir passt. Du musst nichts entscheiden, und es ist komplett kostenlos.', b: 'Kostenlosen Termin anfragen', l: 'Ich schaue mich noch um', x: 'Schließen' },
    ar: { t: 'لقيت اللي بتدور عليه؟', p: 'يبقى خلينا نتكلم شوية. هنشوف على راحتك إيه اللي يناسبك. مش لازم تقرر أي حاجة، والموضوع كله ببلاش.', b: 'اطلب ميعاد ببلاش', l: 'لسه بتفرج', x: 'إغلاق' },
    en: { t: 'Found what you were looking for?', p: "Then let's have a quick chat. We'll look at what suits you, at your pace. You don't have to decide anything, and it's completely free.", b: 'Request a free appointment', l: "I'm still looking around", x: 'Close' }
  };
  var onHome = !!document.getElementById('app');

  var css = '.yf-pop{position:fixed;z-index:1000;left:16px;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));margin:0 auto;max-width:400px;box-sizing:border-box;background:#fff;color:#193329;border-radius:20px;padding:22px 20px 14px;box-shadow:0 30px 70px -20px rgba(25,51,41,.55),0 0 0 1px rgba(25,51,41,.14);text-align:center;font-family:inherit;opacity:0;transform:translateY(40px) scale(.96);transition:opacity .45s ease,transform .6s cubic-bezier(.16,1,.3,1)}' +
    '.yf-pop.on{opacity:1;transform:none}' +
    '.yf-pop img{width:64px;height:64px;border-radius:50%;margin:-54px auto 10px;display:block;border:4px solid #fff;box-shadow:0 6px 16px -6px rgba(25,51,41,.4);background:#efefee}' +
    '.yf-pop b{display:block;font-size:19px;line-height:1.3}' +
    '.yf-pop p{margin:8px 0 16px;font-size:15px;line-height:1.5;color:rgba(25,51,41,.72)}' +
    '.yf-pop a{display:flex;align-items:center;justify-content:center;min-height:52px;border-radius:999px;background:#c6f432;color:#193329;font-weight:700;font-size:16px;text-decoration:none}' +
    '.yf-pop .yf-later{margin-top:6px;background:none;border:0;font:inherit;font-size:14px;color:rgba(25,51,41,.62);cursor:pointer;padding:8px;text-decoration:underline}' +
    '.yf-pop .yf-x{position:absolute;top:6px;right:8px;width:40px;height:40px;border:0;background:none;font-size:24px;line-height:1;color:rgba(25,51,41,.62);cursor:pointer}' +
    '[dir=rtl] .yf-pop .yf-x{right:auto;left:8px}' +
    '@media (min-width:900px){.yf-pop{left:auto;right:28px;bottom:28px}[dir=rtl] .yf-pop{right:auto;left:28px}}' +
    '@media (max-width:720px){.yf-pop{bottom:calc(96px + env(safe-area-inset-bottom,0px))}}' +
    '@media (prefers-reduced-motion:reduce){.yf-pop{transition:none}}';

  function lang() { var l = (document.documentElement.lang || 'de').slice(0, 2); return T[l] ? l : 'de'; }
  function formInView() {
    var f = document.getElementById('termin');
    if (!f) return false;
    var r = f.getBoundingClientRect();
    return r.top < innerHeight && r.bottom > 0;
  }
  function stop() { done = true; clearTimeout(timer); }
  function reset() { if (done) return; clearTimeout(timer); timer = setTimeout(show, IDLE_MS); }

  var pop;
  function hide() {
    if (!pop) return;
    var el = pop; pop = null;
    el.classList.remove('on');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 450);
  }
  function show() {
    if (done) return;
    if (formInView()) return reset();
    stop();
    try { sessionStorage.setItem('yf-pop', '1'); } catch (e) {}
    var L = lang(), t = T[L];
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    pop = document.createElement('div');
    pop.className = 'yf-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-labelledby', 'yfPopTitle');
    pop.dir = L === 'ar' ? 'rtl' : 'ltr';
    pop.innerHTML = '<button type="button" class="yf-x"></button><img src="/img/karim-avatar.webp" width="64" height="64" alt=""><b id="yfPopTitle"></b><p></p><a></a><button type="button" class="yf-later"></button>';
    pop.querySelector('.yf-x').setAttribute('aria-label', t.x);
    pop.querySelector('.yf-x').textContent = '×';
    pop.querySelector('b').textContent = t.t;
    pop.querySelector('p').textContent = t.p;
    var a = pop.querySelector('a');
    a.textContent = t.b;
    a.href = onHome ? '#termin' : (L === 'de' ? '/#termin' : '/?lang=' + L + '#termin');
    pop.querySelector('.yf-later').textContent = t.l;
    a.addEventListener('click', function (e) {
      var f = document.getElementById('termin');
      if (f) { e.preventDefault(); hide(); f.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    pop.querySelector('.yf-x').addEventListener('click', hide);
    pop.querySelector('.yf-later').addEventListener('click', hide);
    document.body.appendChild(pop);
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (pop) pop.classList.add('on'); }); });
  }

  ['scroll', 'touchstart', 'pointerdown', 'keydown'].forEach(function (ev) { addEventListener(ev, reset, { passive: true }); });
  // Wer schon etwas eintippt, wird nicht unterbrochen
  addEventListener('input', stop, true);
  addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  reset();
})();
