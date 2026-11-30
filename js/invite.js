/* Einladungs-Popup: erscheint einmal pro Sitzung nach 2,5 Minuten auf der Seite, mittig mit abgedunkeltem Hintergrund. Nicht, wenn das Formular gerade sichtbar ist oder
   schon jemand etwas eingetippt hat. Gleicher Sitzungsschlüssel wie auf /beratung. */
(function () {
  var DELAY_MS = 150000, timer, done = false;
  try { if (sessionStorage.getItem('yf-pop') || sessionStorage.getItem('yf-sent')) done = true; } catch (e) {}
  if (done) return;

  var T = {
    de: { t: 'Hast du gefunden, was du suchst?', p: 'Dann lass uns einfach kurz sprechen. Wir schauen in deinem Tempo, was zu dir passt. Du musst nichts entscheiden, und es ist komplett kostenlos.', b: 'Kostenlosen Termin anfragen', l: 'Ich schaue mich noch um', x: 'Schließen' },
    ar: { t: 'لقيت اللي بتدور عليه؟', p: 'يبقى خلينا نتكلم شوية. هنشوف على راحتك إيه اللي يناسبك. مش لازم تقرر أي حاجة، والموضوع كله ببلاش.', b: 'اطلب ميعاد ببلاش', l: 'لسه بتفرج', x: 'إغلاق' },
    en: { t: 'Found what you were looking for?', p: "Then let's have a quick chat. We'll look at what suits you, at your pace. You don't have to decide anything, and it's completely free.", b: 'Request a free appointment', l: "I'm still looking around", x: 'Close' }
  };
  var onHome = !!document.getElementById('app');

  var css = '.yf-back{position:fixed;inset:0;z-index:999;background:rgba(25,51,41,.45);opacity:0;transition:opacity .4s ease}.yf-back.on{opacity:1}' +
    '.yf-pop{position:fixed;z-index:1000;left:50%;top:50%;width:calc(100% - 32px);max-width:420px;margin:0;box-sizing:border-box;background:#fff;color:#193329;border-radius:20px;padding:22px 20px 14px;box-shadow:0 30px 70px -20px rgba(25,51,41,.55),0 0 0 1px rgba(25,51,41,.14);text-align:center;font-family:Poppins,"IBM Plex Sans Arabic",system-ui,sans-serif;padding-top:46px;opacity:0;transform:translate(-50%,-44%) scale(.94);transition:opacity .45s ease,transform .6s cubic-bezier(.16,1,.3,1)}' +
    '.yf-pop.on{opacity:1;transform:translate(-50%,-50%)}' +
    '.yf-pop img{width:80px;height:80px;border-radius:50%;margin:-86px auto 12px;display:block;border:4px solid #fff;box-shadow:0 6px 16px -6px rgba(25,51,41,.4);background:#efefee}' +
    '.yf-pop b{display:block;font-size:19px;line-height:1.3}' +
    '.yf-pop p{margin:8px 0 16px;font-size:15px;line-height:1.5;color:rgba(25,51,41,.72)}' +
    '.yf-pop a{display:flex;align-items:center;justify-content:center;min-height:52px;border-radius:999px;background:#f2614d;color:#ffffff;font-weight:700;font-size:16px;text-decoration:none;outline-offset:3px}' +
    '.yf-pop .yf-later{margin-top:6px;background:none;border:0;font-family:inherit;font-size:14px;color:rgba(25,51,41,.62);cursor:pointer;padding:8px;text-decoration:underline}' +
    '.yf-pop .yf-x{position:absolute;top:6px;right:8px;width:40px;height:40px;border:0;background:none;font-size:24px;line-height:1;color:rgba(25,51,41,.62);cursor:pointer}' +
    '[dir=rtl] .yf-pop .yf-x{right:auto;left:8px}' +
    '@media (prefers-reduced-motion:reduce){.yf-pop{transition:none}}';

  function lang() { var l = (document.documentElement.lang || 'de').slice(0, 2); return T[l] ? l : 'de'; }
  function formInView() {
    var f = document.getElementById('termin');
    if (!f) return false;
    var r = f.getBoundingClientRect();
    return r.top < innerHeight && r.bottom > 0;
  }
  function stop() { done = true; clearTimeout(timer); }
  function reset(ms) { if (done) return; clearTimeout(timer); timer = setTimeout(show, ms || 20000); }

  var pop, back;
  function hide() {
    if (!pop) return;
    var el = pop, bk = back; pop = null; back = null;
    el.classList.remove('on'); if (bk) bk.classList.remove('on');
    setTimeout(function () { [el, bk].forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); }); }, 450);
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
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true');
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
    back = document.createElement('div'); back.className = 'yf-back'; back.addEventListener('click', hide);
    document.body.appendChild(back);
    document.body.appendChild(pop);
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (pop) pop.classList.add('on'); if (back) back.classList.add('on'); }); });
    var b = pop.querySelector('a'); if (b && b.focus) b.focus({ preventScroll: true });
  }

  // Wer schon etwas eintippt, wird nicht unterbrochen
  addEventListener('input', stop, true);
  addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  reset(DELAY_MS);
})();
