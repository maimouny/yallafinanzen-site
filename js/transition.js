// Sanfter Seitenwechsel aus dem Menü: Das YallaFinanzen-Logo baut sich auf, die nächste Seite blendet weich ein.
(function () {
  var KEY = 'yl-trans';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = '' +
    '.ylt{position:fixed;inset:0;z-index:10000;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;opacity:0;pointer-events:none;transition:opacity .35s ease}' +
    '.ylt.on{opacity:1;pointer-events:auto}' +
    '.ylt svg{width:96px;height:64px;overflow:visible}' +
    '.ylt .p{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0);opacity:0}' +
    '.ylt .f{transform-box:fill-box;transform-origin:0 50%;transform:scaleX(0)}' +
    '.ylt .wm{font:800 20px/1 Poppins,system-ui,sans-serif;letter-spacing:.08em;color:#193329;text-transform:uppercase;display:flex;gap:0}' +
    '.ylt .wm span{display:inline-block;opacity:0;transform:translateY(10px)}' +
    '.ylt .line{width:0;height:3px;border-radius:3px;background:#f2614d}' +
    '.ylt.play .p{animation:yltP .5s cubic-bezier(.2,.9,.3,1.25) forwards}' +
    '.ylt.play .f{animation:yltF .45s ease-out forwards}' +
    '.ylt.play .wm span{animation:yltUp .4s forwards}' +
    '.ylt.play .line{animation:yltLine .6s .35s ease forwards}' +
    '.ylt.done .p,.ylt.done .f,.ylt.done .wm span{opacity:1;transform:none}.ylt.done .line{width:120px}' +
    '@keyframes yltP{to{transform:none;opacity:1}}@keyframes yltF{to{transform:none}}' +
    '@keyframes yltUp{to{transform:none;opacity:1}}@keyframes yltLine{to{width:120px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function build() {
    var o = document.createElement('div'); o.className = 'ylt'; o.setAttribute('aria-hidden', 'true');
    var letters = 'Yalla Finanzen'.split('').map(function (c, i) {
      return '<span style="animation-delay:' + (0.25 + i * 0.03).toFixed(2) + 's">' + (c === ' ' ? '&nbsp;' : c) + '</span>';
    }).join('');
    o.innerHTML = '<svg viewBox="0 0 30 20"><path class="p" style="animation-delay:.12s" d="M3 13L8 6L13 13Z" fill="#2b5545"/><path class="p" style="animation-delay:.2s" d="M17 13L22 7L27 13Z" fill="#2b5545"/><g class="p"><path d="M8 13L15 2.5L22 13Z" fill="#193329"/><path d="M15 2.5L22 13H15Z" fill="#0f241c"/></g><rect class="f" style="animation-delay:.3s" x="1" y="13" width="28" height="2" fill="#111"/><rect class="f" style="animation-delay:.36s" x="1" y="15" width="28" height="2" fill="#dd0000"/><rect class="f" style="animation-delay:.42s" x="1" y="17" width="28" height="2" fill="#ffce00"/></svg><div class="wm">' + letters + '</div><div class="line"></div>';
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
