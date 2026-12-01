// Sanfter Seitenwechsel aus dem Menü: Das YallaFinanzen-Logo baut sich auf, die nächste Seite blendet weich ein.
(function () {
  var KEY = 'yl-trans';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = '' +
    '.ylt{position:fixed;inset:0;z-index:10000;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;opacity:0;pointer-events:none;transition:opacity .35s ease}' +
    '.ylt.on{opacity:1;pointer-events:auto}' +
    '.ylt svg{width:96px;height:64px;overflow:visible}' +
    '.ylt .big{transform-origin:50% 100%;transform:scale(.4) translateY(14px);opacity:0}' +
    '.ylt .small{transform-origin:50% 100%;transform:translateY(-26px);opacity:0}' +
    '.ylt .wm{font:800 20px/1 Poppins,system-ui,sans-serif;letter-spacing:.08em;color:#193329;text-transform:uppercase;display:flex;gap:0}' +
    '.ylt .wm span{display:inline-block;opacity:0;transform:translateY(10px)}' +
    '.ylt .line{width:0;height:3px;border-radius:3px;background:#f2614d}' +
    '.ylt.play .big{animation:yltBig .55s cubic-bezier(.2,.9,.3,1.2) forwards}' +
    '.ylt.play .small{animation:yltSmall .5s .2s cubic-bezier(.3,1.4,.5,1) forwards}' +
    '.ylt.play .wm span{animation:yltUp .4s forwards}' +
    '.ylt.play .line{animation:yltLine .6s .35s ease forwards}' +
    '.ylt.done .big,.ylt.done .small,.ylt.done .wm span{opacity:1;transform:none}.ylt.done .line{width:120px}' +
    '@keyframes yltBig{to{transform:none;opacity:1}}@keyframes yltSmall{to{transform:none;opacity:1}}' +
    '@keyframes yltUp{to{transform:none;opacity:1}}@keyframes yltLine{to{width:120px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function build() {
    var o = document.createElement('div'); o.className = 'ylt'; o.setAttribute('aria-hidden', 'true');
    var letters = 'Yalla Finanzen'.split('').map(function (c, i) {
      return '<span style="animation-delay:' + (0.25 + i * 0.03).toFixed(2) + 's">' + (c === ' ' ? '&nbsp;' : c) + '</span>';
    }).join('');
    o.innerHTML = '<svg viewBox="0 0 30 20"><path class="big" d="M15 0l15 20H0z" fill="#193329"/><path class="small" d="M15 9l6 8H9z" fill="#f2614d"/></svg><div class="wm">' + letters + '</div><div class="line"></div>';
    document.body.appendChild(o);
    return o;
  }

  // Ankunft: Logo steht schon, Seite blendet weich ein
  var arrived = false;
  try { arrived = sessionStorage.getItem(KEY) === '1'; sessionStorage.removeItem(KEY); } catch (e) {}
  if (arrived && !reduce) {
    var a = build(); a.classList.add('done', 'on'); a.style.transition = 'none';
    var hide = function () { requestAnimationFrame(function () { a.style.transition = ''; setTimeout(function () { a.classList.remove('on'); setTimeout(function () { a.remove(); }, 400); }, 120); }); };
    if (document.readyState === 'complete') hide(); else window.addEventListener('load', hide);
    setTimeout(hide, 1500);
  }

  // Klick auf ein Thema im Menü
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('.menu-panel a, .ylm-panel a');
    if (!link || reduce || e.metaKey || e.ctrlKey || e.shiftKey || link.target === '_blank') return;
    var url = new URL(link.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname) return;
    e.preventDefault();
    var o = build();
    requestAnimationFrame(function () { o.classList.add('on', 'play'); });
    try { sessionStorage.setItem(KEY, '1'); } catch (err) {}
    setTimeout(function () { location.href = url.href; }, 750);
  }, true);

  // Zurück-Taste (Seite aus dem Cache): Overlay entfernen
  window.addEventListener('pageshow', function (ev) { if (ev.persisted) document.querySelectorAll('.ylt').forEach(function (x) { x.remove(); }); });
})();
