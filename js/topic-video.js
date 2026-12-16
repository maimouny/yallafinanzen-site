/* Video oben auf den Themenseiten (Hormozi-Aufbau, Karim 2026-12-15):
   - kurze Vorschau ohne Ton, darüber "Klick für Ton"; der Klick startet das Video mit Ton von vorn
   - keine Spul-Leiste, kein Vor- und Zurückspulen; Klick = Pause/Weiter
   - Fortschrittsbalken läuft in den ersten 5 Sekunden schnell (30 %), danach gleichmäßig
   - 720p bei wenig Bandbreite, sonst 1080p, 4K nur bei hohem Bedarf
   Ein Video pro Thema möglich; ohne eigenes Video läuft das allgemeine (ALLGEMEIN).
   Neues Video: Dateien nach /videos/ legen und unten eintragen. */
(function () {
  var ALLGEMEIN = {
    poster: '/videos/startseite-v7-schnell.webp',
    preview: '/videos/startseite-v7-schnell-preview.mp4',
    sd: '/videos/startseite-v7-schnell-720p.mp4',
    hd: '/videos/startseite-v7-schnell-1080p.mp4',
    uhd: '/videos/startseite-v7-schnell-4k.mp4'
  };
  var VIDEOS = {
    /* z. B. kv: { hd: '/videos/kv-1080p.mp4', uhd: '/videos/kv-4k.mp4', poster: '/videos/kv.jpg' } */
    /* Investment-Guide oben (Karim 2026-12-16): Gefühls-Schnitt, Knopf darunter direkt in den Funnel */
    investment: {
      poster: '/videos/investment-v4-schnell.webp',
      preview: '/videos/investment-v4-schnell-preview.mp4',
      sd: '/videos/investment-v4-schnell-720p.mp4',
      hd: '/videos/investment-v4-schnell-1080p.mp4',
      uhd: '/videos/investment-v4-schnell-4k.mp4'
    }
  };
  /* Kunden-Videobewertungen (für alle Themenseiten), z. B.
     { src: '/videos/review-ali.mp4', name: 'Ali Z.' }. Leer = nur Text-Bewertungen. */
  var REVIEWS = [];
  var MAP = {
    'krankenversicherung': 'kv', 'health-insurance': 'kv',
    'vermoegensaufbau': 'vermoegen', 'investing': 'vermoegen',
    'altersvorsorge': 'rente', 'retirement-planning': 'rente',
    'berufsunfaehigkeit': 'bu', 'income-protection': 'bu',
    'kindervorsorge': 'kinder', 'child-savings': 'kinder',
    'staatliche-zulagen': 'zulagen', 'state-subsidies': 'zulagen',
    'versicherungen': 'versicherungen', 'insurance': 'versicherungen'
  };
  var TXT = {
    de: { top: 'Dein Video läuft bereits', tap: 'Klick hier für Ton', play: 'Video abspielen' },
    ar: { top: 'الفيديو شغال دلوقتي', tap: 'دوس هنا عشان تسمع الصوت', play: 'شغّل الفيديو' },
    en: { top: 'Your video is already playing', tap: 'Click here for sound', play: 'Play video' }
  };
  var p = location.pathname, lang = /^\/ar\//.test(p) ? 'ar' : (/^\/en\//.test(p) ? 'en' : 'de');
  var rbox = document.getElementById('rvids');
  if (rbox && REVIEWS.length) {
    REVIEWS.forEach(function (r) {
      var fig = document.createElement('figure'), v = document.createElement('video');
      v.src = r.src + '#t=0.1'; v.controls = true; v.playsInline = true; v.preload = 'metadata'; v.setAttribute('playsinline', '');
      fig.appendChild(v);
      if (r.name) { var c = document.createElement('figcaption'); c.textContent = r.name; c.dir = 'ltr'; fig.appendChild(c); }
      rbox.appendChild(fig);
    });
    rbox.hidden = false;
  }
  /* Player in einen Kasten setzen. Gibt { wrap, setLang } zurück: der Investment-Guide baut seine Seite
     beim Sprachwechsel neu und hängt denselben Player wieder ein, die Wiedergabe läuft weiter. */
  function mount(box, cfg, lang) {
    var t = TXT[lang] || TXT.de;

    var wrap = document.createElement('div'); wrap.className = 'vp is-muted'; wrap.dir = 'ltr';
    var v = document.createElement('video');
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = 'none';
    ['muted', 'playsinline', 'disablepictureinpicture', 'disableremoteplayback'].forEach(function (a) { v.setAttribute(a, ''); });
    v.setAttribute('controlslist', 'nodownload nofullscreen noremoteplayback noplaybackrate');
    if (cfg.poster) v.poster = cfg.poster;
    var connection = navigator.connection || {};
    function slow() {
      return connection.saveData || /[23]g/.test(connection.effectiveType || '') ||
        (connection.downlink > 0 && connection.downlink < 4);
    }
    function fullSource() {
      if (slow() && cfg.sd) return cfg.sd;
      var px = box.clientWidth * (window.devicePixelRatio || 1);
      if (cfg.uhd && !slow() && px > 1920 && connection.downlink >= 8) return cfg.uhd;
      return cfg.hd;
    }

    var unmute = document.createElement('button'); unmute.type = 'button'; unmute.className = 'vp-unmute';
    unmute.innerHTML = '<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      '<span class="vp-txt"><span class="vp-top"></span><span class="vp-tap"></span></span>';
    var topLine = unmute.querySelector('.vp-top');
    topLine.textContent = t.play;
    unmute.querySelector('.vp-tap').textContent = t.tap;
    var dir = lang === 'ar' ? 'rtl' : 'ltr'; unmute.dir = dir;
    var big = document.createElement('button'); big.type = 'button'; big.className = 'vp-play'; big.setAttribute('aria-label', t.play);
    big.innerHTML = '<svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
    var bar = document.createElement('div'); bar.className = 'vp-bar'; bar.setAttribute('aria-hidden', 'true');
    var fill = document.createElement('i'); bar.appendChild(fill);
    wrap.appendChild(v); wrap.appendChild(unmute); wrap.appendChild(big); wrap.appendChild(bar);
    box.appendChild(wrap);

    /* Fortschritt: erste 5 s -> 30 %, danach gleichmäßig bis 100 % (Karim: Video soll kurz wirken) */
    function prog(s, d) {
      if (!d || !isFinite(d)) return 0;
      var A = Math.min(5, d / 4), P = 0.3;
      if (s <= A) { var u = s / A; return P * (1 - (1 - u) * (1 - u)); }
      return Math.min(1, P + (1 - P) * (s - A) / Math.max(0.1, d - A));
    }
    var preview = true;
    var raf = 0;
    function tick() { fill.style.width = (prog(v.currentTime, v.duration) * 100).toFixed(2) + '%'; raf = v.paused ? 0 : requestAnimationFrame(tick); }
    function startTick() { if (!preview && !raf) raf = requestAnimationFrame(tick); }
    v.addEventListener('play', function () { wrap.classList.remove('is-paused'); startTick(); });
    v.addEventListener('pause', function () {
      if (preview || !v.paused) return;
      wrap.classList.add('is-paused');
      cancelAnimationFrame(raf);
      tick();
    });
    v.addEventListener('ended', function () { wrap.classList.add('is-paused'); fill.style.width = '100%'; });

    /* kein Spulen: jeder Sprung wird zurückgesetzt */
    var last = 0, own = false;
    v.addEventListener('timeupdate', function () { if (!preview && !v.seeking) last = v.currentTime; });
    v.addEventListener('seeking', function () { if (preview) return; if (own) { own = false; return; } if (Math.abs(v.currentTime - last) > 0.5) v.currentTime = last; });
    function seekTo(s) { own = true; v.currentTime = s; last = s; }
    v.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    wrap.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    function go(promise) { if (promise && promise.catch) promise.catch(function () { wrap.classList.add('is-paused'); }); }
    unmute.addEventListener('click', function () {
      if (!preview) return;
      preview = false;
      v.loop = false;
      wrap.classList.remove('is-muted');
      v.muted = false; v.removeAttribute('muted');
      v.src = fullSource();
      go(v.play());
    });
    function toggle() {
      if (wrap.classList.contains('is-muted')) { unmute.click(); return; }
      if (v.ended) seekTo(0);
      if (v.paused) go(v.play()); else v.pause();
    }
    big.addEventListener('click', toggle);
    v.addEventListener('click', toggle);
    v.addEventListener('playing', function () {
      if (preview) topLine.textContent = t.top;
    });
    v.addEventListener('error', function () {
      if (preview) {
        topLine.textContent = t.play;
        v.removeAttribute('src');
        v.load();
      } else if (cfg.sd && v.getAttribute('src') !== cfg.sd) {
        v.src = cfg.sd;
        go(v.play());
      }
    });
    if (cfg.preview && !slow() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.loop = true;
      v.src = cfg.preview;
      v.play().catch(function () {
        if (preview) topLine.textContent = t.play;
      });
    }
    function setLang(l) {
      t = TXT[l] || TXT.de;
      topLine.textContent = preview && !v.paused ? t.top : t.play;
      unmute.querySelector('.vp-tap').textContent = t.tap;
      unmute.dir = l === 'ar' ? 'rtl' : 'ltr';
      big.setAttribute('aria-label', t.play);
    }
    return { wrap: wrap, setLang: setLang };
  }
  /* für Seiten ohne #tvid (Investment-Guide): window.ylVideo(kasten, 'investment', 'ar') */
  window.ylVideo = function (box, key, l) {
    var cfg = VIDEOS[key] || ALLGEMEIN;
    return cfg && cfg.hd ? mount(box, cfg, l) : null;
  };

  var box = document.getElementById('tvid');
  if (!box) return;
  var key = null;
  Object.keys(MAP).forEach(function (k) { if (p.indexOf('/' + k + '-heidelberg') !== -1) key = MAP[k]; });
  var cfg = (key && VIDEOS[key]) || ALLGEMEIN;
  if (!cfg || !cfg.hd) return;
  mount(box, cfg, lang);
})();
